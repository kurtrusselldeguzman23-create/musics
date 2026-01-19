from django.urls import path, reverse_lazy
from django.contrib.auth import views as auth_views
from . import views

urlpatterns = [
    path('', views.track_list, name='track_list'),
    path('upload/', views.upload_track, name='upload_track'),

    # New placeholder views (you can implement them later)
    path('profile/', views.profile, name='profile'),
    path('about/', views.about, name='about'),
    path('settings/', views.settings_view, name='settings'),
    path('accounts/login/', auth_views.LoginView.as_view(template_name='music/login.html'), name='login'),
    # Playlist URLs
    path('playlists/', views.my_playlists, name='my_playlists'),
    path('playlists/create/', views.playlist_create, name='playlist_create'),
    path('playlists/<int:playlist_id>/', views.playlist_detail, name='playlist_detail'),
    path('accounts/logout/',
         auth_views.LogoutView.as_view(
             next_page=reverse_lazy('track_list'),   # or '/' or whatever you want
             http_method_names=['get', 'post']       # ← allows GET (not default!)
         ),
         name='logout'),

    
]