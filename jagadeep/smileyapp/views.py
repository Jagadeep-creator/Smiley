from django.shortcuts import render

def home(request):
    return render(request, 'smileyapp/index.html')