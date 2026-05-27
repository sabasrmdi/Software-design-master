from django import forms
from home.models import Advertisement


class ApplicantSignUpForm(forms.Form):
    pass


class fForm(forms.ModelForm):
    class Meta:
        model = Advertisement
