from django.urls import path, include

urlpatterns = [
    path('', include('apiapp.urls')),
]
