import os
from django.contrib import admin
from django.urls import path, include, re_path
from django.conf import settings
from django.conf.urls.static import static
from django.http import HttpResponse

admin.site.site_header = " TESKO DUDE ADMIN "
admin.site.site_title = " TESKO DUDE ADMIN "

def index_view(request):
    index_path = os.path.join(settings.BASE_DIR, '../teskofrontend/build/index.html')
    if os.path.exists(index_path):
        with open(index_path, 'r', encoding='utf-8') as f:
            return HttpResponse(f.read())
    return HttpResponse("TESKO DUDE Backend API is Running.")

urlpatterns = [
    path('admin/', admin.site.urls),
    path("api/", include("app.urls")),
    re_path(r'^(?!api/|admin/|static/|images/).*$', index_view),
]

urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

# The above line is used to displayb the image in admin pannel actually the above line is added to the urlpatters=[] when we click on image link in admin table
