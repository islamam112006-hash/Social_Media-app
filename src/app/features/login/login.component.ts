import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ValidationService } from '../../shared/validation/validation.service';
import { AuthService } from '../../core/auth/services/auth.service';
import { HttpErrorResponse } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { APP_NAME } from '../../core/app-brand';
@Component({
  selector: 'app-login',
  imports: [RouterLink,ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  readonly appName = APP_NAME;
  private formBuilder = inject(FormBuilder)
  private validationService = inject(ValidationService)
  private authService = inject(AuthService)
  private router = inject(Router)
  isSubmitting: boolean = false
  errorMessage: string = ''

  togglePasswordVisibility(passwordInput: HTMLInputElement): void {
    if(passwordInput.type === "password")
      passwordInput.type = "text"
    else{
      passwordInput.type = "password"
    }
  }

  loginRequestSubscription: Subscription = new Subscription()

  loginForm = this.formBuilder.nonNullable.group({
    login : ['',[Validators.required,Validators.minLength(3)]],
    password : ['',[Validators.required]],
  },{updateOn:'change'})

  submitLoginForm():void{
    this.isSubmitting = true
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.isSubmitting = false;
      return;
    }

    // if the form is valid, make sure to stop the previous request and make a new one 
    this.loginRequestSubscription.unsubscribe();
    
    this.loginRequestSubscription = this.authService.login(this.loginForm.value).subscribe(
      {
        next : (res)=>{
          localStorage.setItem("token",res.data.token)
          localStorage.setItem("user",JSON.stringify(res.data.user) )

          this.router.navigate(['/feed'])
          console.log(res)
        },
        error : (err:HttpErrorResponse )=>{
          this.isSubmitting = false;
          this.errorMessage = err.error.message
          console.log(err)
        },
        complete : ()=>{
          this.isSubmitting = false;
        }
      }
    )
    console.log(this.loginForm.value);
  }


  // helper methods 
  isInvalid(controlName: string): boolean {
    const control = this.loginForm.get(controlName);
    return !!control && control.invalid && control.touched;
  }
  
  getError(controlName: string): string | null {
    const control = this.loginForm.get(controlName);
    return this.validationService.getErrorMessage(controlName, control, this.loginForm);
  }
}
