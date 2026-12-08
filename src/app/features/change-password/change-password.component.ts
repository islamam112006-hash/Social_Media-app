import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ValidationService } from '../../shared/validation/validation.service';
import { AuthService } from '../../core/auth/services/auth.service';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-change-password',
  imports: [ReactiveFormsModule],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.css',
})
export class ChangePasswordComponent {
  private formBuilder = inject(FormBuilder)
  private validationService = inject(ValidationService)
  private authService = inject(AuthService)
  private router = inject(Router)

  isSubmittingPasswordChange: boolean = false
  isPasswordChangeComplete: boolean = false
  errorMessage: string = ''
  passwordChangeSubscription: Subscription = new Subscription()
  
  // form Builder
  changePasswordForm = this.formBuilder.nonNullable.group({
    password : ["", [Validators.required]],
    newPassword : ["",[Validators.required,Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]],
    confirmPassword: ["",[Validators.required]]
  },{validators:this.passwordMatchValidator,updateOn:'change'})

  // action Taken 
  submitPasswordChange(): void
  {
    console.log(this.changePasswordForm)
    this.isSubmittingPasswordChange = true
    if (this.changePasswordForm.invalid) {
      this.changePasswordForm.markAllAsTouched();
      this.isSubmittingPasswordChange = false;
      return;
    }

    // if the form is valid, make sure to stop the previous request and make a new one 
    this.passwordChangeSubscription.unsubscribe();

    console.log(this.changePasswordForm.value)
    const passwordFormValues = this.changePasswordForm.value;
    const passwordChangePayload = {
      password: passwordFormValues.password,
      newPassword: passwordFormValues.newPassword
    };

    this.passwordChangeSubscription = this.authService.changePassword(passwordChangePayload).subscribe({
      next: (res)=> {
        console.log(res)

      },
      error : (err : HttpErrorResponse )=>{
        this.isSubmittingPasswordChange = false
        this.errorMessage = err.error.message
        console.log(err.error.message)
      },
      complete:()=>{
        this.isSubmittingPasswordChange = false
        this.isPasswordChangeComplete = true;
        this.errorMessage = ''
      }
    })


  }


  togglePasswordVisibility(passwordInput: HTMLInputElement): void {
    if(passwordInput.type === "password")
      passwordInput.type = "text"
    else{
      passwordInput.type = "password"
    }
  }
  
  isInvalid(controlName: string): boolean {
    const control = this.changePasswordForm.get(controlName);
    return !!control && control.invalid && control.touched;
  }
  
  getError(controlName: string): string | null {
    const control = this.changePasswordForm.get(controlName);
    return this.validationService.getErrorMessage(controlName, control, this.changePasswordForm);
  }


  passwordMatchValidator(group: AbstractControl): ValidationErrors | null {
    const newPasswordValue = group.get('newPassword')?.value;
    const confirmationPasswordValue = group.get('confirmPassword')?.value;
  
    if (!confirmationPasswordValue) return null;
  
    // to do : set control error 
    if(newPasswordValue === confirmationPasswordValue)
    {
      group.get('confirmPassword')?.setErrors(null)
      return null ; 
    }
    else {
      group.get('confirmPassword')?.setErrors({ 'passwordMismatch': 'confirm Password should match the original password.' });
      return {passwordMismatch: true}
    }
  }
}
