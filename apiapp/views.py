import json
import math
import random
from django.http import JsonResponse
from django.shortcuts import render

# Dataset de anillos concéntricos
def make_ring_dataset(n_inner=150, n_outer=200, noise=0.15):
    data = []
    # círculo interno (label 0)
    for _ in range(n_inner):
        r = random.gauss(0.6, noise)
        theta = random.random() * 2 * math.pi
        x = r * math.cos(theta)
        y = r * math.sin(theta)
        data.append({'x': x, 'y': y, 'label': 0})
    # círculo externo (label 1)
    for _ in range(n_outer):
        r = random.gauss(1.8, noise)
        theta = random.random() * 2 * math.pi
        x = r * math.cos(theta)
        y = r * math.sin(theta)
        data.append({'x': x, 'y': y, 'label': 1})
    return data

def index(request):
    return render(request, 'index.html')

def data_api(request):
    data = make_ring_dataset()
    response = {
        'points': data,
        'sigmoid': {
            'k': 6.0,
            'shift': 0.0
        }
    }
    return JsonResponse(response)
