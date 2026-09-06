param(
  [string]$OutputDirectory = 'C:\Users\ezraw\.codex\visualizations\2026\09\06\01a078a0-0b1d-7040-8d09-ac059b531bd2'
)

Add-Type -AssemblyName System.Drawing

$manifest = Get-Content -Raw (Join-Path $PSScriptRoot '..\app\topic-images.json') | ConvertFrom-Json -AsHashtable
$publicDirectory = (Resolve-Path (Join-Path $PSScriptRoot '..\public')).Path
New-Item -ItemType Directory -Force -Path $OutputDirectory | Out-Null

$cellWidth = 240
$imageHeight = 135
$labelHeight = 44
$columns = 5
$font = [System.Drawing.Font]::new('Arial', 9)
$labelBrush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(28, 28, 28))
$backgroundBrush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(248, 246, 241))

foreach ($subject in @('cooking', 'photography', 'video', 'drawing')) {
  $items = @($manifest.GetEnumerator() | Where-Object { $_.Key.StartsWith("${subject}:") })
  $rows = [Math]::Ceiling($items.Count / $columns)
  $sheet = [System.Drawing.Bitmap]::new($cellWidth * $columns, ($imageHeight + $labelHeight) * $rows)
  $graphics = [System.Drawing.Graphics]::FromImage($sheet)
  $graphics.FillRectangle($backgroundBrush, 0, 0, $sheet.Width, $sheet.Height)
  $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic

  for ($index = 0; $index -lt $items.Count; $index += 1) {
    $item = $items[$index]
    $column = $index % $columns
    $row = [Math]::Floor($index / $columns)
    $x = $column * $cellWidth
    $y = $row * ($imageHeight + $labelHeight)
    $relativePath = $item.Value.src.TrimStart('/').Replace('/', [IO.Path]::DirectorySeparatorChar)
    $imagePath = Join-Path $publicDirectory $relativePath
    $image = $null
    try { $image = [System.Drawing.Image]::FromFile($imagePath) } catch { }
    if ($null -ne $image) {
      $scale = [Math]::Max($cellWidth / $image.Width, $imageHeight / $image.Height)
      $sourceWidth = [Math]::Floor($cellWidth / $scale)
      $sourceHeight = [Math]::Floor($imageHeight / $scale)
      $sourceX = [Math]::Floor(($image.Width - $sourceWidth) / 2)
      $sourceY = [Math]::Floor(($image.Height - $sourceHeight) / 2)
      $destination = [System.Drawing.Rectangle]::new($x, $y, $cellWidth, $imageHeight)
      $graphics.DrawImage($image, $destination, $sourceX, $sourceY, $sourceWidth, $sourceHeight, [System.Drawing.GraphicsUnit]::Pixel)
      $image.Dispose()
    }

    $title = $item.Key.Substring($subject.Length + 1)
    $label = "{0:d2}  {1}" -f ($index + 1), $title
    $labelRect = [System.Drawing.RectangleF]::new($x + 7, $y + $imageHeight + 5, $cellWidth - 14, $labelHeight - 6)
    $graphics.DrawString($label, $font, $labelBrush, $labelRect)
  }

  $outputPath = Join-Path $OutputDirectory "making-atlas-${subject}-topic-images.jpg"
  $sheet.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
  $graphics.Dispose()
  $sheet.Dispose()
  Write-Output $outputPath
}

$font.Dispose()
$labelBrush.Dispose()
$backgroundBrush.Dispose()
