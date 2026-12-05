from django.shortcuts import render

# Create your views here.
from django.shortcuts import render, redirect
from django.contrib import messages
from django.db.models import Q

from .models import Project
from .forms import ProjectForm


def index(request):

    search_query = request.GET.get('q', '')

    projects = Project.objects.all().order_by('-created_at')

    if search_query:
        projects = projects.filter(
            name__icontains=search_query
        )

    total_projects = Project.objects.count()

    in_progress = Project.objects.filter(
        status='progress'
    ).count()

    completed = Project.objects.filter(
        status='done'
    ).count()

    context = {
        'projects': projects,
        'total_projects': total_projects,
        'in_progress': in_progress,
        'completed': completed,
        'search_query': search_query,
    }

    return render(
        request,
        'dashboard/index.html',
        context
    )


def create_project(request):

    if request.method == 'POST':

        form = ProjectForm(request.POST)

        if form.is_valid():

            form.save()

            messages.success(
                request,
                'Project created successfully!'
            )

            return redirect('index')

    return redirect('index')
