from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from .models import Track, Playlist
from .forms import TrackUploadForm, PlaylistCreateForm, AddTrackToPlaylistForm


def track_list(request):
    tracks = Track.objects.all().order_by('-uploaded_at')
    return render(request, 'music/track_list.html', {'tracks': tracks})


@login_required
def upload_track(request):
    if request.method == 'POST':
        form = TrackUploadForm(request.POST, request.FILES)
        if form.is_valid():
            track = form.save(commit=False)
            track.uploaded_by = request.user
            track.save()
            return redirect('track_list')
    else:
        form = TrackUploadForm()

    return render(request, 'music/upload.html', {'form': form})

@login_required
def profile(request):
    return render(request, 'music/profile.html', {'user': request.user})

def about(request):
    return render(request, 'music/about.html')

@login_required
def settings_view(request):
    return render(request, 'music/settings.html')

@login_required
def playlist_create(request):
    if request.method == 'POST':
        form = PlaylistCreateForm(request.POST)
        if form.is_valid():
            playlist = form.save(commit=False)
            playlist.owner = request.user
            playlist.save()
            messages.success(request, f"Playlist '{playlist.name}' created!")
            return redirect('playlist_detail', playlist_id=playlist.id)
    else:
        form = PlaylistCreateForm()

    return render(request, 'music/playlist_create.html', {'form': form})


@login_required
def playlist_detail(request, playlist_id):
    playlist = get_object_or_404(Playlist, id=playlist_id, owner=request.user)

    if request.method == 'POST':
        form = AddTrackToPlaylistForm(request.POST)
        if form.is_valid():
            track = form.cleaned_data['track']
            playlist.tracks.add(track)
            messages.success(request, f"Added '{track.title}' to '{playlist.name}'")
            return redirect('playlist_detail', playlist_id=playlist.id)
    else:
        form = AddTrackToPlaylistForm()
        # Optional: limit to tracks not already in playlist
        # form.fields['track'].queryset = Track.objects.exclude(playlists=playlist)

    return render(request, 'music/playlist_detail.html', {
        'playlist': playlist,
        'form': form,
    })


@login_required
def my_playlists(request):
    playlists = Playlist.objects.filter(owner=request.user)
    return render(request, 'music/my_playlists.html', {'playlists': playlists})