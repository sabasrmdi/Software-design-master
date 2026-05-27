from django.shortcuts import render, redirect
from django.contrib import messages
from .forms import ApplicantForm, EmployerForm, CreateAdForm, AdForm
from advertisement.models import Advertisement
from employer.models import Employer


def home(request):
    if request.user.is_authenticated:
        if hasattr(request.user, 'applicant'):
            context = {'acc': request.user.applicant, 'ads': list(Advertisement.objects.filter(active=True))[:5]}
            return render(request, 'home/home-applicant.html', context)
        elif hasattr(request.user, 'employer'):
            context = {'acc': request.user.employer, 'title': request.user.employer.title,
                       'ads': list(Advertisement.objects.filter(active=True))[:5]}
            return render(request, 'home/home-employer.html', context)
        else:
            return redirect('admin/')
    return render(request, 'home/home-anonymous.html', {'ads': list(Advertisement.objects.filter(active=True))[:5]})


def search(request):
    query = request.GET.get('q', '')
    if query == '':
        result = list(Advertisement.objects.all())
    else:
        result = list(Advertisement.objects.filter(employer__title__icontains=query, active=True)) \
                 + list(Advertisement.objects.filter(title__icontains=query, active=True))
    if not result:
        messages.error(request, 'No results for your search', 'danger')
    context = {'result': result}
    return render(request, 'home/search.html', context)


def profile(request):
    if request.user.is_authenticated:
        if request.method == 'POST':
            if hasattr(request.user, 'applicant'):
                form = ApplicantForm(request.POST, instance=request.user.applicant)
            elif hasattr(request.user, 'employer'):
                form = EmployerForm(request.POST, instance=request.user.employer)
            if form.is_valid():
                form.save()
            messages.success(request, 'Your information has been updated successfully', 'success')
            return redirect('home:home')
        else:
            if hasattr(request.user, 'applicant'):
                acc = request.user.applicant
                form = ApplicantForm(instance=request.user.applicant)
            elif hasattr(request.user, 'employer'):
                acc = request.user.employer
                form = EmployerForm(instance=request.user.employer)
            else:
                _id = request.user.id
                return redirect(f'/admin/auth/user/{_id}/change/')
            return render(request, 'home/profile.html', {'acc': acc, 'form': form})
    else:
        messages.error(request, 'Please log in first', 'danger')
        return redirect('home:home')


def employer_details(request, title):
    if request.user.is_authenticated:
        if hasattr(request.user, 'employer'):
            if request.user.employer.title == title:
                return redirect('home:profile')
            else:
                pass
        elif hasattr(request.user, 'applicant'):
            pass
        else:
            pass
    else:
        pass
    return render(request, 'home/company-detail.html', {'company': Employer.objects.get(title=title)})


def employer_ad(request, title):
    context = {'ads': list(Advertisement.objects.filter(employer__title=title, active=True))}
    if request.user.is_authenticated:
        if hasattr(request.user, 'employer'):
            if request.user.employer.title == title:
                context = {'ads': list(Advertisement.objects.filter(employer__title=title, active=True)) + list(
                    Advertisement.objects.filter(employer__title=title, active=False))}
    return render(request, 'home/company-ad.html', context)


def ad_details(request, pk):
    ad = Advertisement.objects.get(id=pk)
    if request.user.is_authenticated:
        if hasattr(request.user, 'employer'):
            if request.user.employer.title == ad.employer.title:
                if request.method == 'POST':
                    form = AdForm(request.POST, instance=ad)
                    if form.is_valid():
                        form.save()
                        return redirect('home:home')
                else:
                    form = AdForm(instance=ad)
                    return render(request, 'home/job-edit.html', {'form': form, 'pk': pk})
            else:
                pass
        else:
            pass
    else:
        pass
    return render(request, 'home/job-detail.html', {'ad': ad, 'employer': ad.employer.title})


def ad_create(request):
    if request.user.is_authenticated:
        if hasattr(request.user, 'employer'):
            if request.method == 'POST':
                form = CreateAdForm(request.POST)
                if form.is_valid():
                    cleaned = form.cleaned_data
                    ad = Advertisement.objects.create(
                        employer=request.user.employer,
                        title=cleaned['title'],
                        category=cleaned['category'],
                        location=cleaned['location'],
                        type=cleaned['type'],
                        experience=cleaned['experience'],
                        salary=cleaned['salary'],
                        description=cleaned['description'],
                        skills=cleaned['skills'],
                        active=True,
                    )
                    messages.success(request, 'Your advertising has been created successfully', 'success')
                    return redirect('home:home')
            else:
                form = CreateAdForm()
                return render(request, 'home/job-create.html', {'form': form})
        else:
            messages.error(request, 'Only employers can create new ads', 'danger')
            return redirect('home:home')
    else:
        messages.error(request, 'Please log in first', 'danger')
        return redirect('home:home')


def ad_delete(request, pk):
    ad = Advertisement.objects.get(id=pk)
    if request.user.is_authenticated:
        if hasattr(request.user, 'employer'):
            if request.user.employer.title == ad.employer.title:
                ad.delete()
                messages.success(request, 'Your advertising has been deleted successfully', 'success')
                return redirect('home:home')
            else:
                messages.error(request, 'Only creators can delete their ads', 'danger')
                return redirect('home:home')
        else:
            messages.error(request, 'Only employers can delete their ads', 'danger')
            return redirect('home:home')
    else:
        messages.error(request, 'Please log in first', 'danger')
        return redirect('home:home')
