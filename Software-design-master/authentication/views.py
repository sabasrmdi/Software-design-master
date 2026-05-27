from django.shortcuts import render, redirect
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.contrib import messages
from .forms import SignUpForm, SignInForm, ForgotForm, VerificationForm, ResetForm
from employer.models import Employer
from applicant.models import Applicant


def signup(request):
    if request.method == 'POST':
        form = SignUpForm(request.POST)
        if form.is_valid():
            cleaned = form.cleaned_data
            user = User.objects.create_user(
                username=cleaned['email'],
                password=cleaned['password'],
            )
            if cleaned['type'] == 'Applicant':
                applicant = Applicant.objects.create(
                    user=user,
                    full_name=cleaned['name'],
                    email=cleaned['email'],
                )
                login(request, user)
            elif cleaned['type'] == 'Employer':
                employer = Employer.objects.create(
                    user=user,
                    title=cleaned['name'],
                    email=cleaned['email'],
                )
                login(request, user)
            messages.success(request, 'You have signed up successfully', 'success')
            return redirect('home:home')
    else:
        form = SignUpForm()
    return render(request, 'authentication/signup.html', {'form': form})


def signin(request):
    if request.method == 'POST':
        form = SignInForm(request.POST)
        if form.is_valid():
            cleaned = form.cleaned_data
            user = authenticate(
                request,
                username=cleaned['email'],
                password=cleaned['password'],
            )
            if user:
                login(request, user)
                messages.success(request, 'You have signed in successfully', 'success')
                return redirect('home:home')
            else:
                messages.error(request, 'Your email or password was incorrect', 'danger')
    else:
        form = SignInForm()
    return render(request, 'authentication/signin.html', {'form': form})


def forgotpassword(request):
    if request.method == 'POST':
        if request.POST['form_type'] == 'email':
            forgot = ForgotForm(request.POST)
            verification = VerificationForm()
            if forgot.is_valid():
                cleaned = forgot.cleaned_data
                user = User.objects.filter(username=cleaned['email'])
                if user:
                    # send registration email
                    user = User.objects.get(username=cleaned['email'])
                    login(request, user)
                    messages.success(request, 'The registration code has been sent to the entered email', 'success')
                else:
                    messages.error(request, 'Your email has not been registered yet', 'danger')
        # elif request.POST['form_type'] == 'code':
        else:
            forgot = ForgotForm()
            verification = VerificationForm(request.POST)
            if verification.is_valid():
                cleaned = verification.cleaned_data
                # check if the user is the owner of the account
                if cleaned['code'] == '12345':
                    return redirect('auth:reset')
                else:
                    messages.error(request, 'The code was incorrect', 'danger')
    else:
        forgot = ForgotForm()
        verification = VerificationForm()
    return render(request, 'authentication/forgot.html', {'forgot': forgot, 'verification': verification})


def resetpassword(request):
    if request.user.is_authenticated:
        if request.method == 'POST':
            form = ResetForm(request.POST)
            if form.is_valid():
                cleaned = form.cleaned_data
                if cleaned['password1'] == cleaned['password2']:
                    user = request.user
                    user.set_password(cleaned['password1'])
                    user.save()
                    login(request, user)
                    messages.success(request, 'You have changed your password successfully', 'success')
                    return redirect('home:home')
                else:
                    messages.error(request, 'Your passwords should be similar', 'danger')
                    return redirect('auth:reset')
        else:
            form = ResetForm()
        return render(request, 'authentication/reset.html', {'form': form})
    else:
        messages.error(request, 'You don\'t have access to this URL', 'danger')
        return redirect('home:home')


def signout(request):
    logout(request)
    return redirect('home:home')
