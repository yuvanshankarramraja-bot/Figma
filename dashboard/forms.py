from django import forms
from .models import Project


class ProjectForm(forms.ModelForm):

    class Meta:
        model = Project
        fields = ['name']

        widgets = {
            'name': forms.TextInput(attrs={
                'class': 'text-field',
                'placeholder': 'Enter project name',
                'maxlength': '100'
            })
        }