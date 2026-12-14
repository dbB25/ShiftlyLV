@extends('layouts.legal')

@section('titulo', 'Términos y condiciones de uso')

@section('contenido')
    <p>
        Al crear una cuenta o usar <strong>ShiftlyLV</strong> aceptas estos términos. Si no estás de acuerdo, no uses el servicio.
    </p>

    <h2>1. Quién ofrece el servicio</h2>
    <p>
        ShiftlyLV es un proyecto académico desarrollado por estudiantes de la {{ config('shiftly.institucion') }}.
        Responsable: {{ config('shiftly.responsable') }}. Domicilio: {{ config('shiftly.domicilio') }}.
        Contacto: <a href="{{ route('contacto') }}">formulario de contacto</a>.
    </p>

    <h2>2. Qué es ShiftlyLV</h2>
    <p>
        Una plataforma gratuita de práctica de inglés profesional con lecciones, ejercicios, glosario y un examen
        diagnóstico orientativo por carrera. <strong>ShiftlyLV no es una institución certificadora</strong>: el nivel MCER
        (A1–C1) que mostramos es una <em>estimación</em> basada en un número reducido de preguntas y no sustituye un examen
        oficial (por ejemplo, TOEFL, IELTS o Cambridge).
    </p>

    <h2>3. Precio</h2>
    <p>
        El uso de ShiftlyLV es <strong>gratuito</strong>. No hay suscripciones, pruebas que se conviertan en pagos ni cobros
        ocultos. La función opcional de ejercicios con inteligencia artificial usa <em>tu propia</em> API Key de OpenAI;
        los cargos que genere esa clave los cobra OpenAI directamente según sus tarifas, no ShiftlyLV. Consulta la
        <a href="{{ route('legal.reembolsos') }}">Política de cancelación y reembolsos</a>.
    </p>

    <h2>4. Cuenta de usuario</h2>
    <ul>
        <li>Debes tener 18 años o más; entre {{ config('shiftly.edad_minima') }} y 17 años necesitas la autorización de tu madre, padre o tutor.</li>
        <li>Proporciona datos verdaderos y mantén tu contraseña en secreto. Eres responsable de la actividad de tu cuenta.</li>
        <li>Puedes eliminar tu cuenta en cualquier momento desde Mi Perfil, sin pasos adicionales ni penalización.</li>
    </ul>

    <h2>5. Uso aceptable</h2>
    <p>No está permitido:</p>
    <ul>
        <li>Intentar acceder sin autorización al panel de gestión, a cuentas ajenas o a la base de datos.</li>
        <li>Publicar en tus lecciones personalizadas contenido ilegal, ofensivo, discriminatorio o que infrinja derechos de terceros.</li>
        <li>Usar bots, hacer scraping masivo o sobrecargar el servicio.</li>
    </ul>
    <p>Podemos suspender o eliminar cuentas que incumplan estas reglas.</p>

    <h2>6. Propiedad intelectual</h2>
    <p>
        El código, diseño, logotipo y contenidos pedagógicos de ShiftlyLV pertenecen a sus autores. Las fotografías,
        tipografías e íconos de terceros se usan bajo sus licencias (ver <a href="{{ route('legal.creditos') }}">Créditos y licencias</a>).
        Conservas los derechos del contenido que tú creas en tus lecciones personalizadas y nos autorizas a guardarlo y
        mostrártelo para prestarte el servicio.
    </p>

    <h2>7. Contenido generado por IA</h2>
    <p>
        Los ejercicios generados con OpenAI se crean automáticamente y pueden contener errores. Revísalos con criterio;
        ShiftlyLV no garantiza su exactitud.
    </p>

    <h2>8. Limitación de responsabilidad</h2>
    <p>
        ShiftlyLV se ofrece «tal cual» y «según disponibilidad», con fines educativos. No garantizamos resultados concretos
        (como aprobar un examen, conseguir un empleo o trabajar en el extranjero), ni que el servicio esté libre de
        interrupciones o errores. En la medida que lo permita la ley aplicable, ShiftlyLV y sus autores no responden por
        daños indirectos derivados del uso del servicio. Nada de lo anterior limita los derechos que te otorga la Ley
        Federal de Protección al Consumidor u otras normas irrenunciables.
    </p>

    <h2>9. Cambios en los términos</h2>
    <p>
        Publicaremos cualquier cambio en esta página con su nueva fecha. Si el cambio es relevante, te lo avisaremos al
        iniciar sesión.
    </p>

    <h2>10. Ley aplicable</h2>
    <p>
        Estos términos se rigen por las leyes de los Estados Unidos Mexicanos. Para cualquier controversia, las partes se
        someten a los tribunales competentes de Pachuca de Soto, Hidalgo, sin perjuicio del derecho de los consumidores a
        acudir ante la Procuraduría Federal del Consumidor (PROFECO).
    </p>
@endsection
