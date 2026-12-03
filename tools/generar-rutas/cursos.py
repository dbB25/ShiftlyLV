# -*- coding: utf-8 -*-
"""Registro de los cursos completos (50 lecciones en 5 etapas) por carrera."""
from curso_sistemas import ETAPAS_SISTEMAS, LECCIONES_SISTEMAS
from curso_medicina import ETAPAS_MEDICINA, LECCIONES_MEDICINA
from curso_gastronomia import ETAPAS_GASTRONOMIA, LECCIONES_GASTRONOMIA
from curso_derecho import ETAPAS_DERECHO, LECCIONES_DERECHO
from curso_arquitectura import ETAPAS_ARQUITECTURA, LECCIONES_ARQUITECTURA
from curso_general import ETAPAS_GENERAL, LECCIONES_GENERAL

CURSOS = {
    "sistemas": {"etapas": ETAPAS_SISTEMAS, "lecciones": LECCIONES_SISTEMAS},
    "medicina": {"etapas": ETAPAS_MEDICINA, "lecciones": LECCIONES_MEDICINA},
    "gastronomia": {"etapas": ETAPAS_GASTRONOMIA, "lecciones": LECCIONES_GASTRONOMIA},
    "derecho": {"etapas": ETAPAS_DERECHO, "lecciones": LECCIONES_DERECHO},
    "arquitectura": {"etapas": ETAPAS_ARQUITECTURA, "lecciones": LECCIONES_ARQUITECTURA},
    "general": {"etapas": ETAPAS_GENERAL, "lecciones": LECCIONES_GENERAL},
}
