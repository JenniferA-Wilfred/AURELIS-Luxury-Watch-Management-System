from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from django.core.paginator import Paginator
from .models import UserProfile, Watch
from .forms import UserProfileForm, WatchForm

@login_required
def profile_view(request):
    profile, created = UserProfile.objects.get_or_create(user=request.user)

    if request.method == 'POST':
        form = UserProfileForm(request.POST, request.FILES, instance=profile)

        if form.is_valid():
            form.save()
            return redirect('profile_display')
    else:
        form = UserProfileForm(instance=profile)

    return render(request, 'profile.html', {
        'form': form,
        'profile': profile
    })

@login_required
def profile_display(request):
    profile, created = UserProfile.objects.get_or_create(user=request.user)

    return render(request, 'profile_display.html', {
        'profile': profile
    })

def index(request):
    watches = Watch.objects.all().order_by('id')
    paginator = Paginator(watches, 5)
    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)

    return render(request, 'index.html', {
        'page_obj': page_obj,
        'total_watches': watches.count()
    })

@login_required
def watch_list(request):
    watches = Watch.objects.all().order_by('id')
    return render(request, 'watches/watch_list.html', {'watches': watches})

@login_required
def watch_create(request):
    if request.method == 'POST':
        form = WatchForm(request.POST)

        if form.is_valid():
            form.save()
            return redirect('watch_list')
    else:
        form = WatchForm()

    return render(request, 'watches/watch_form.html', {
        'form': form,
        'title': 'Add New Watch'
    })

@login_required
def watch_update(request, pk):
    watch = get_object_or_404(Watch, pk=pk)

    if request.method == 'POST':
        form = WatchForm(request.POST, instance=watch)

        if form.is_valid():
            form.save()
            return redirect('watch_list')
    else:
        form = WatchForm(instance=watch)

    return render(request, 'watches/watch_form.html', {
        'form': form,
        'title': 'Update Watch'
    })

@login_required
def watch_delete(request, pk):
    watch = get_object_or_404(Watch, pk=pk)

    if request.method == 'POST':
        watch.delete()
        return redirect('watch_list')

    return render(request, 'watches/watch_confirm_delete.html', {
        'watch': watch
    })
