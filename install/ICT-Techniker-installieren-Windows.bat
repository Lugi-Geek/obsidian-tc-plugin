@echo off
rem ICT-Techniker - Obsidian-Plugin herunterladen und installieren (Doppelklick)
chcp 65001 >nul
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0ICT-Techniker-installieren-Windows.ps1" %*
