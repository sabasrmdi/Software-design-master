from django import forms
from .models import Employer


class EmployerSignUpForm(forms.Form):
    pass


class fForm(forms.ModelForm):
    class Meta:
        model = Employer
