import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { ChatListComponent } from './components/chat-list/chat-list.component';
import { ChatViewComponent } from './components/chat-view/chat-view.component';

const routes: Routes = [
  { path: '', redirectTo: '/signup', pathMatch: 'full' }, // Redirect to signup on default
  { path: 'signup', component: SignupComponent }, // Signup page route
  { path: 'login', component: LoginComponent }, // Login page route
  { path: 'chat', component: ChatListComponent }, // Chat list route
  { path: 'chat/:chatId', component: ChatViewComponent }, // Chat view route with param
  { path: '**', redirectTo: '/login' } // Catch-all route, redirects to login
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
