from django.shortcuts import render

# Create your views here.
import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import Album

@csrf_exempt
def api_albuns(request):
    if request.method =="POST":
        dados = json.loads(request.body)
        ano = int(dados.get("ano", 0))
        avaliacao = float(dados.get("avaliacao", 0))

        if not (1900<= ano <=2026) or not (0 <= avaliacao <= 10):
            return JsonResponse({"erro": "Ano deve ser entre 1900 e 2026 e a avaliação entre 0 e 10."}, status=400)

        album = Album.objects.create(
            titulo=dados["titulo"],
            artista=dados["artista"],
            ano=ano,
            avaliacao=avaliacao,
        )
        return JsonResponse({"id": album.id}, status=201)


    albuns = list(Album.objects.values())
    return JsonResponse(albuns, safe=False)

def resumo_albuns(request):
    albuns = Album.objects.all()
    total = len(albuns)

    if total == 0:
        return JsonResponse({"total": 0, "media_avaliacao": 0, "melhor": "-"})

    soma = 0
    melhor_avaliacao = -1
    melhor_titulo = ""

    for a in albuns:
        soma += a.avaliacao
        if a.avaliacao > melhor_avaliacao:
            melhor_avaliacao = a.avaliacao
            melhor_titulo = a.titulo

    media_avaliacao = round(soma / total, 2)

    return JsonResponse({
        "total": total,
        "media_avaliacao": media_avaliacao,
        "melhor": melhor_titulo,
    })        
 



    