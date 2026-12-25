# Ampliación C. Leer críticamente un artículo científico
# Competencias digitales para el uso de la información
# Pablo Sánchez-Núñez (UC3M) · https://doi.org/10.5281/zenodo.24515144
# Licencia del código: MIT · Libro: https://pablosancheznunez.com/competencias-informacion/
#
# Script con todo el código del capítulo, para ejecutarlo en RStudio o Positron.
# Los ejercicios tienen huecos (______): complétalos y compara con el libro.


# ----------------------------------------------------------------------
# 3. Riesgo relativo y riesgo absoluto
# ----------------------------------------------------------------------
riesgo_control <- 0.02      # abandono sin el programa
riesgo_programa <- 0.01     # abandono con el programa
c(reduccion_relativa = 1 - riesgo_programa / riesgo_control,
  reduccion_absoluta = riesgo_control - riesgo_programa,
  numero_necesario = 1 / (riesgo_control - riesgo_programa))


# ----------------------------------------------------------------------
# Ejercicio C.1
# ----------------------------------------------------------------------
# EJERCICIO: completa los huecos ______
1 / (0.30 - ______)
