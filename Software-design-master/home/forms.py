from django import forms
from employer.models import Employer
from applicant.models import Applicant
from advertisement.models import Advertisement


class ApplicantForm(forms.ModelForm):
    class Meta:
        model = Applicant
        fields = ['full_name', 'phone', 'email', 'birth', 'gender', 'marital_status', 'location', 'degree',
                  'experience', 'skills', ]


class EmployerForm(forms.ModelForm):
    class Meta:
        model = Employer
        fields = ['title', 'location', 'type', 'email', 'phone', 'website', 'description']


class AdForm(forms.ModelForm):
    class Meta:
        model = Advertisement
        fields = ['title', 'category', 'location', 'type', 'experience', 'salary', 'description', 'skills', 'active']


class CreateAdForm(forms.Form):
    title = forms.CharField(label='TITLE')
    category = forms.CharField(label='CATEGORY')
    location = forms.CharField(label='LOCATION')
    type = forms.CharField(label='TYPE OF EMPLOYMENT')
    experience = forms.CharField(label='EXPERIMENTS NEEDED', widget=forms.TextInput)
    salary = forms.CharField(label='SALARY')
    description = forms.CharField(label='DESCRIPTIONS', widget=forms.TextInput)
    skills = forms.CharField(label='SKILLS NEEDED', widget=forms.TextInput)

