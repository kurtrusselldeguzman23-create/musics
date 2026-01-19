from django import forms
from .models import Track, Playlist


class TrackUploadForm(forms.ModelForm):
    class Meta:
        model = Track
        fields = ['title', 'artist', 'audio_file']

        widgets = {
            'audio_file': forms.FileInput(attrs={'accept': 'audio/*'}),
        }

class PlaylistCreateForm(forms.ModelForm):
    class Meta:
        model = Playlist
        fields = ['name', 'description']
        widgets = {
            'description': forms.Textarea(attrs={'rows': 3}),
        }


class AddTrackToPlaylistForm(forms.Form):
    track = forms.ModelChoiceField(
        queryset=Track.objects.all(),
        label="Select a song to add"
    )