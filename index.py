import os

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "learning_site.settings")

from django.core.wsgi import get_wsgi_application

app = get_wsgi_application()
application = app
handler = app
