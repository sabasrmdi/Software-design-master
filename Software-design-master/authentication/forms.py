from django import forms


class SignUpForm(forms.Form):
    name = forms.CharField(label='FULL NAME / COMPANY TITLE')
    email = forms.EmailField(label='EMAIL ADDRESS')
    password = forms.CharField(
        label='PASSWORD ',
        widget=forms.PasswordInput()
    )
    type = forms.ChoiceField(
        label='',
        widget=forms.RadioSelect,
        choices={'Applicant': 'I\'m an applicant', 'Employer': 'I\'m an employer'}
    )


class SignInForm(forms.Form):
    email = forms.EmailField(label='ENTER YOUR EMAIL')
    password = forms.CharField(
        label='ENTER YOUR PASSWORD',
        widget=forms.PasswordInput()
    )


class ForgotForm(forms.Form):
    email = forms.EmailField(label='ENTER YOUR EMAIL')


class VerificationForm(forms.Form):
    code = forms.CharField(
        label='ENTER VERIFICATION CODE',
        widget=forms.NumberInput()
    )


class ResetForm(forms.Form):
    password1 = forms.CharField(
        label='ENTER NEW PASSWORD',
        widget=forms.PasswordInput()
    )
    password2 = forms.CharField(
        label='REPEAT NEW PASSWORD',
        widget=forms.PasswordInput()
    )
