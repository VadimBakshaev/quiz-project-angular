import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserRoutingModule } from './user-routing-module';
import { LoginComponent } from './login/login';
import { SignupComponent } from './signup/signup';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    LoginComponent,
    SignupComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,    
    RouterModule,
    UserRoutingModule,
  ],
  providers:[
    
  ]
})
export class UserModule { }
