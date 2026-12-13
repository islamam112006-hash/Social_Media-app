import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms'
import { ValidationService } from '../../shared/validation/validation.service';
import { AuthService } from '../../core/auth/services/auth.service';
import { Subscription } from 'rxjs';
import { APP_NAME } from '../../core/app-brand';

@Component({
  selector: 'app-register',
  imports: [RouterLink,ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  readonly appName = APP_NAME;
  private formBuilder = inject(FormBuilder)
  private validationService = inject(ValidationService)
  private authService = inject(AuthService)
  private router = inject(Router)
  
  isSubmittingRegistration: boolean = false
  registrationSubscription: Subscription = new Subscription()




  togglePasswordVisibility(passwordInput: HTMLInputElement): void {
    if(passwordInput.type === "password")
      passwordInput.type = "text"
    else{
      passwordInput.type = "password"
    }
  }


  registerForm = this.formBuilder.nonNullable.group({
    name : ['',[Validators.required,Validators.minLength(3)]],
    username : [''],
    email : ['',[Validators.required,Validators.email]],
    dateOfBirth : ['',[Validators.required]],
    gender : ['',[Validators.required]],
    password : ['',[Validators.required , Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]],
    rePassword : ['',[Validators.required]]
  },{ validators: this.passwordMatchValidator , updateOn:'change'})


  passwordMatchValidator(group: AbstractControl): ValidationErrors | null {
    const passwordValue = group.get('password')?.value;
    const confirmationPasswordValue = group.get('rePassword')?.value;
  
    if (!passwordValue || !confirmationPasswordValue) return null;
  
    // to do : set control error 
    return passwordValue === confirmationPasswordValue ? null : { passwordMismatch: true };
  }

  submitRegistrationForm(): void {
    this.isSubmittingRegistration = true


    // check if the form is not valid
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      this.isSubmittingRegistration = false
      return;
    }

    // if the form is valid So make sure to stop the previous request to make new one now 
    this.registrationSubscription.unsubscribe();

    // Then subscribe to the registration service
    this.registrationSubscription = this.authService.register(this.registerForm.value).subscribe({
      next:(res)=>{
        console.log(res)
        this.router.navigate(['/login'])
      },
      error:(err)=>{
        this.isSubmittingRegistration = false
        console.log(err)
      },
      complete:()=>{
        this.isSubmittingRegistration = false
      }
    })
    console.log(this.registerForm.value);
  }

  // Helper Methods 
  hasPasswordMismatch(): boolean {
    return (
      this.registerForm.errors?.['passwordMismatch'] &&
      this.registerForm.get('rePassword')?.touched
    );
  }

  isInvalid(controlName: string): boolean {
    const control = this.registerForm.get(controlName);
    return !!control && control.invalid && control.touched;
  }
  
  getError(controlName: string): string | null {
    const control = this.registerForm.get(controlName);
    return this.validationService.getErrorMessage(controlName, control, this.registerForm);
  }
}
