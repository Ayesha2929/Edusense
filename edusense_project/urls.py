from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('edusense.urls')),
]

if settings.DEBUG:
    # Serve static and media during development
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
    for d in getattr(settings, 'STATICFILES_DIRS', []):
        urlpatterns += static(settings.STATIC_URL, document_root=d)
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
