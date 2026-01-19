from django.db import models
from django.contrib.auth.models import User


class Track(models.Model):
    title       = models.CharField(max_length=200)
    artist      = models.CharField(max_length=200, blank=True)
    audio_file  = models.FileField(upload_to='tracks/%Y/%m/%d/')
    uploaded_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title} - {self.artist or 'Unknown'}"

    @property
    def filename(self):
        return self.audio_file.name.split('/')[-1]
    
class Playlist(models.Model):
    name        = models.CharField(max_length=150)
    description = models.TextField(blank=True)
    owner       = models.ForeignKey(User, on_delete=models.CASCADE, related_name='playlists')
    tracks      = models.ManyToManyField(Track, related_name='playlists', blank=True)
    created_at  = models.DateTimeField(auto_now_add=True)
    updated_at  = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.name