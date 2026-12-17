$ErrorActionPreference = 'Stop'

$dotCommand = Get-Command dot -ErrorAction SilentlyContinue
if ($dotCommand) {
  $dotPath = $dotCommand.Source
} else {
  $dotPath = Join-Path ${env:ProgramFiles} 'Graphviz\bin\dot.exe'
  if (-not (Test-Path -LiteralPath $dotPath)) {
    throw 'Graphviz no está instalado o "dot" no está disponible en PATH.'
  }
}

foreach ($archivo in Get-ChildItem -LiteralPath $PSScriptRoot -Filter '*.dot') {
  foreach ($formato in @('svg', 'png')) {
    $salida = Join-Path $PSScriptRoot ($archivo.BaseName + '.' + $formato)
    & $dotPath "-T$formato" $archivo.FullName -o $salida
    if ($LASTEXITCODE -ne 0) { throw "Graphviz falló en $($archivo.Name)." }
    Write-Output $salida
  }
}