@echo off
REM Simple HTTP Server for SpinShot Game
REM Using PowerShell to serve files

powershell -Command "
$root = Get-Location
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add('http://localhost:8000/')
$listener.Start()
Write-Host 'Server running at http://localhost:8000/'
Write-Host 'Press Ctrl+C to stop'

while ($listener.IsListening) {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response
    
    $path = $request.Url.LocalPath
    if ($path -eq '/') { $path = '/index.html' }
    
    $file = Join-Path $root $path
    
    if (Test-Path $file -PathType Leaf) {
        $content = Get-Content $file -Raw
        if ($file -like '*.js') {
            $response.ContentType = 'text/javascript'
        } elseif ($file -like '*.css') {
            $response.ContentType = 'text/css'
        } else {
            $response.ContentType = 'text/html'
        }
        
        $buffer = [System.Text.Encoding]::UTF8.GetBytes($content)
        $response.ContentLength64 = $buffer.Length
        $response.OutputStream.Write($buffer, 0, $buffer.Length)
    } else {
        $response.StatusCode = 404
    }
    
    $response.OutputStream.Close()
}
$listener.Stop()
"
