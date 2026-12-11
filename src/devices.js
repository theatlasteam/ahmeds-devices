export const devices = [
  {
    id: 'cactus',
    image: '/devices/cactus.png',
    hasGsiPatcher: true,
    manufacturer: 'Xiaomi',
    name: 'Redmi 6A',
    fullName: 'Xiaomi Redmi 6A',
    codename: 'cactus',
    releaseTag: 'cactus-oneui41-v8',
    releaseAssets: [
      {
        name: 'OneUI-Core-4.1-cactus-v8.img',
        size: '1.72 GiB',
        sha256: '2be04e36f032b0b0a93bbed5cb3ff08ccfa4bb2bfa5bd7cc4d64ac2116be7884',
        url: 'https://github.com/theatlasteam/ahmeds-devices/releases/download/cactus-oneui41-v8/OneUI-Core-4.1-cactus-v8.img',
        desc: {
          en: 'EROFS (lz4hc) System Image — One UI Core 4.1 (Android 12) PoC',
          ru: 'Системный образ EROFS (lz4hc) — One UI Core 4.1 (Android 12) PoC',
        },
      },
      {
        name: 'recovery.img',
        size: '26.8 MiB',
        sha256: '39acae8667457f4b77a6a467b5f7bc9523ba28e02cedad7dd3a09af43e3c5353',
        url: 'https://github.com/theatlasteam/ahmeds-devices/releases/download/cactus-oneui41-v8/recovery.img',
        desc: {
          en: 'OrangeFox Recovery for cactus',
          ru: 'Рекавери OrangeFox для cactus',
        },
      },
      {
        name: 'vbmeta.img',
        size: '8.0 MiB',
        sha256: 'de02a2ba144af88cd1e11d2146f904c8712f7ec067662e0188cb88ac08c0ad42',
        url: 'https://github.com/theatlasteam/ahmeds-devices/releases/download/cactus-oneui41-v8/vbmeta.img',
        desc: {
          en: 'AVB disabled vbmeta (flags=0x3, required to boot)',
          ru: 'vbmeta с отключённой проверкой AVB (flags=0x3, обязательно)',
        },
      },
      {
        name: 'CactusConfigurator.apk',
        size: '17 KiB',
        sha256: 'f26af518dd0a9a5128846c9bc5b773c4ee9efd9a80f58df4dfda7509ee4e3d31',
        url: 'https://github.com/theatlasteam/ahmeds-devices/releases/download/cactus-oneui41-v8/CactusConfigurator.apk',
        desc: {
          en: 'Standalone APK (already preinstalled in v8)',
          ru: 'Отдельный APK (уже предустановлен в v8)',
        },
      },
      {
        name: 'SHA256SUMS.txt',
        size: '340 B',
        sha256: 'Verify all release downloads against this manifest',
        url: 'https://github.com/theatlasteam/ahmeds-devices/releases/download/cactus-oneui41-v8/SHA256SUMS.txt',
        desc: {
          en: 'SHA-256 checksums for all files',
          ru: 'Контрольные суммы SHA-256 для всех файлов',
        },
      },
    ],
    installGuide: {
      en: [
        {
          shortTitle: 'Requirements',
          title: 'Basic requirements',
          items: [
            'Read through the instructions at least once before actually following them.',
            'Make sure your computer has <code>adb</code> and <code>fastboot</code> installed.',
            'Your Redmi 6A (<code>cactus</code>) must have an <strong>unlocked bootloader</strong>.',
            'Install <strong>ALPS vendor dieD 0.6</strong> (Android 10, VNDK 29) with kernel <code>4.9.337-dieD-v1.1+</code> before flashing.',
            'Remember: this is an experimental <strong>Proof of Concept (PoC)</strong>. Audio, battery reporting, camera, and RIL are broken or untested.',
          ],
        },
        {
          shortTitle: 'Recovery & vbmeta',
          title: 'Flashing OrangeFox & vbmeta',
          items: [
            'Download <code>recovery.img</code> and <code>vbmeta.img</code> (AVB flags=0x3) from the Builds page.',
            'Boot into Fastboot mode by holding <code>Volume Down</code> + <code>Power</code>.',
            'Flash vbmeta with verification disabled: <code>fastboot --disable-verity --disable-verification flash vbmeta vbmeta.img</code>.',
            'Flash OrangeFox Recovery: <code>fastboot flash recovery recovery.img</code>.',
            'Reboot straight into Recovery: <code>fastboot oem reboot-recovery</code>.',
          ],
        },
        {
          shortTitle: 'Backups',
          title: 'Backing up critical partitions',
          items: [
            'In OrangeFox, back up <code>boot</code>, <code>recovery</code>, <code>vbmeta</code>, <code>nvram</code>, <code>nvdata</code>, <code>persist</code>, and <code>protect1/2</code>.',
            'Copy your backups off the phone to your PC via MTP before wiping anything.',
          ],
        },
        {
          shortTitle: 'Transfer',
          title: 'Transferring the system image',
          items: [
            'Download <code>OneUI-Core-4.1-cactus-v8.img</code> (1.72 GiB) from the Builds page and verify its SHA-256.',
            'In OrangeFox, enable <strong>MTP</strong> (do not use <code>adb push</code> for 1.7 GiB files in MTK OrangeFox, as ADB can drop mid-transfer).',
            'Copy <code>OneUI-Core-4.1-cactus-v8.img</code> into <code>/sdcard/Download/</code>.',
          ],
        },
        {
          shortTitle: 'Flash',
          title: 'Flashing One UI Core 4.1',
          items: [
            'In OrangeFox, tap <strong>Install</strong> → navigate to <code>Download/OneUI-Core-4.1-cactus-v8.img</code>.',
            'Select <strong>System Image</strong> as the target partition and swipe to flash.',
            'Go to <strong>Wipe</strong> → wipe <strong>Dalvik / ART Cache</strong> and <strong>Cache</strong>.',
            'If coming from LineageOS or MIUI, perform <strong>Format Data</strong> (type <code>yes</code>) so Android 12 initializes cleanly.',
          ],
        },
        {
          shortTitle: 'First Boot',
          title: 'Booting One UI Core 4.1',
          items: [
            'Tap <strong>Reboot System</strong>. First boot takes ~2–3 minutes at the Samsung Galaxy logo.',
            'Once booted, <code>lmkd_cactus</code> starts automatically at boot to keep UI smooth and sync hardware backlight + Power-button wake.',
            'Open <strong>Cactus Configurator</strong> from the app drawer to toggle Samsung <code>floating_feature.xml</code> blur and performance flags.',
          ],
        },
      ],
      ru: [
        {
          shortTitle: 'Требования',
          title: 'Основные требования',
          items: [
            'Прочитайте инструкцию целиком перед началом прошивки.',
            'Убедитесь, что на ПК установлены <code>adb</code> и <code>fastboot</code>.',
            'На Redmi 6A (<code>cactus</code>) должен быть <strong>разблокирован загрузчик</strong>.',
            'Должен быть установлен вендор <strong>ALPS dieD 0.6</strong> (Android 10, VNDK 29) с ядром <code>4.9.337-dieD-v1.1+</code>.',
            'Помните: это экспериментальный <strong>Proof of Concept (PoC)</strong>. Звук, корректный заряд батареи, камера и связь сейчас не работают.',
          ],
        },
        {
          shortTitle: 'Рекавери и vbmeta',
          title: 'Прошивка OrangeFox и vbmeta',
          items: [
            'Скачайте <code>recovery.img</code> и <code>vbmeta.img</code> (AVB flags=0x3) со страницы сборок.',
            'Переведите телефон в Fastboot: зажмите <code>Громкость Вниз</code> + <code>Питание</code>.',
            'Прошейте vbmeta: <code>fastboot --disable-verity --disable-verification flash vbmeta vbmeta.img</code>.',
            'Прошейте OrangeFox: <code>fastboot flash recovery recovery.img</code>.',
            'Перезагрузитесь в рекавери: <code>fastboot oem reboot-recovery</code>.',
          ],
        },
        {
          shortTitle: 'Бэкап',
          title: 'Резервное копирование разделов',
          items: [
            'В OrangeFox сделайте бэкап <code>boot</code>, <code>recovery</code>, <code>vbmeta</code>, <code>nvram</code>, <code>nvdata</code>, <code>persist</code> и <code>protect1/2</code>.',
            'Скопируйте бэкапы на ПК по MTP перед очисткой разделов.',
          ],
        },
        {
          shortTitle: 'Перенос',
          title: 'Копирование системного образа',
          items: [
            'Скачайте <code>OneUI-Core-4.1-cactus-v8.img</code> (1.72 ГБ) со страницы сборок и сверьте SHA-256.',
            'В OrangeFox включите <strong>MTP</strong> (не используйте <code>adb push</code> для больших файлов в MTK OrangeFox — соединение может оборваться).',
            'Скопируйте <code>OneUI-Core-4.1-cactus-v8.img</code> в папку <code>/sdcard/Download/</code>.',
          ],
        },
        {
          shortTitle: 'Прошивка',
          title: 'Прошивка One UI Core 4.1',
          items: [
            'В OrangeFox откройте <strong>Установка</strong> → выберите <code>Download/OneUI-Core-4.1-cactus-v8.img</code>.',
            'Выберите целевой раздел <strong>System Image</strong> и прошейте.',
            'Откройте <strong>Очистка</strong> → очистите <strong>Dalvik / ART Cache</strong> и <strong>Cache</strong>.',
            'При переходе с LineageOS или MIUI выполните <strong>Format Data</strong> (введите <code>yes</code>) для чистого запуска Android 12.',
          ],
        },
        {
          shortTitle: 'Запуск',
          title: 'Первый запуск One UI Core 4.1',
          items: [
            'Нажмите <strong>Перезагрузка → Система</strong>. Первая загрузка на логотипе Samsung Galaxy занимает 2–3 минуты.',
            'Демон <code>lmkd_cactus</code> запускается автоматически и обеспечивает плавный интерфейс, пробуждение по кнопке питания и ползунок яркости.',
            'Откройте <strong>Cactus Configurator</strong> в меню приложений для настройки флагов Samsung <code>floating_feature.xml</code>.',
          ],
        },
      ],
    },
    statusType: 'poc',
    statusBadge: {
      en: 'PoC / Experimental',
      ru: 'PoC / Эксперимент',
    },
    tagline: {
      en: 'Samsung One UI Core 4.1 (Android 12) running on MT6765 + 2 GB RAM',
      ru: 'Samsung One UI Core 4.1 (Android 12) на MT6765 с 2 ГБ ОЗУ',
    },
    overview: {
      en: 'Despite being widely considered impossible on 4PDA due to MediaTek Helio A22, Android 10 VNDK 29 vendor, and 2 GB RAM, Samsung One UI Core 4.1 (Android 12, Galaxy M32 SM-M325FV base) boots with full 60 fps hardware SurfaceFlinger composition, Wi-Fi, Bluetooth, Lock Screen, and hardware backlight control. It remains a Proof of Concept (PoC) — audio, battery percentage reporting, RIL, and camera still need work.',
      ru: 'Несмотря на репутацию «невозможного» на 4PDA из-за MediaTek Helio A22, вендора Android 10 (VNDK 29) и 2 ГБ ОЗУ, Samsung One UI Core 4.1 (Android 12, база Galaxy M32 SM-M325FV) запускается с аппаратной композицией SurfaceFlinger 60 fps, Wi-Fi, Bluetooth, экраном блокировки и рабочей подсветкой. Проект находится в статусе Proof of Concept (PoC): звук, корректный заряд батареи, связь и камера ещё не исправлены.',
    },
    specs: {
      manufacturer: 'Xiaomi',
      codename: 'cactus',
      soc: 'MediaTek Helio A22 (MT6765)',
      cpu: '4× Cortex-A53 @ 2.0 GHz (arm64-v8a)',
      gpu: 'PowerVR GE8320',
      ram: '2 GB LPDDR3',
      storage: '32 GB eMMC (2.50 GiB /system)',
      display: '5.45" IPS LCD (720×1440)',
      vendor: 'ALPS dieD 0.6 (Android 10, VNDK 29)',
      kernel: '4.9.337-dieD-v1.1+ (SELinux Permissive)',
    },
    working: {
      en: [
        'Boots cleanly to One UI Core 4.1 (Android 12) Home Screen',
        '60 fps hardware SurfaceFlinger composition (MTK HWC)',
        'Touchscreen, Status Bar, Navigation Bar, Quick Settings & Lock Screen',
        'Power button sleep/wake & live brightness slider (via lmkd_cactus backlight sync)',
        'Wi-Fi & Bluetooth',
        'Smooth UI with custom lmkd_cactus daemon (eliminates 1000ms ActivityManager stalls)',
        'Cactus Configurator app (live floating_feature.xml blur & performance toggles)',
        'Preinstalled FOSS Browser & restored Samsung Battery/Device Care, SmartCapture, Finder',
      ],
      ru: [
        'Стабильная загрузка до рабочего стола One UI Core 4.1 (Android 12)',
        'Аппаратная композиция SurfaceFlinger 60 fps (MTK HWC)',
        'Тачскрин, шторка уведомлений, панель навигации и экран блокировки',
        'Кнопка питания (сон/пробуждение) и ползунок яркости (через lmkd_cactus)',
        'Wi-Fi и Bluetooth',
        'Плавный интерфейс благодаря нативному демону lmkd_cactus (убраны зависания ActivityManager)',
        'Приложение Cactus Configurator (настройка floating_feature.xml и твиков производительности)',
        'Предустановлен FOSS Browser, возвращены SmartManager_v5, SmartCapture и Finder',
      ],
    },
    broken: {
      en: [
        'Sound / Audio — audioserver crashes against MTK Android 10 audio HAL',
        'Battery reporting — stuck at 100% / power stats not wired properly',
        'Camera — untested / likely broken on vendor HAL mismatch',
        'Mobile Radio / RIL / Calls / Mobile Data — untested',
        'No Google Mobile Services (GMS stripped intentionally for 2 GB RAM)',
      ],
      ru: [
        'Звук / Аудио — падение audioserver из-за несовместимости с MTK audio HAL (Android 10)',
        'Индикация батареи — застревает на 100% / некорректная статистика заряда',
        'Камера — не тестировалась / вероятны сбои HAL',
        'Мобильная связь / RIL / звонки — не тестировались',
        'Нет Google-сервисов (GMS вырезаны намеренно ради 2 ГБ ОЗУ)',
      ],
    },
    engineeringLog: {
      en: [
        {
          step: 'VNDK 29 + Exact EROFS Packaging',
          detail:
            'Injected com.android.vndk.v29.apex and lib/lib64 symlinks for ALPS dieD 0.6 vendor. Extracted all 6,063 exact fs_config permissions and SELinux file_contexts and repacked as EROFS (-zlz4hc, 1.72 GiB) to fit the 2.50 GiB /system partition.',
        },
        {
          step: 'SELinux CIL Deduplication',
          detail:
            'Stripped 23 duplicate genfscon rules (1 in plat_sepolicy.cil, 22 MTK rules in system_ext_sepolicy.cil) that caused secilc compilation failure at t=4.97s.',
        },
        {
          step: 'Native lmkd_cactus C Daemon',
          detail:
            'Samsung lmkd exited on boot due to missing kernel 4.9 memory.pressure_level, causing ActivityManager to sleep 1000ms on every tap. Wrote a lightweight ARM64 C replacement implementing SOCK_SEQPACKET /dev/socket/lmkd.',
        },
        {
          step: 'Zero-CPU Hardware Backlight Sync',
          detail:
            'Samsung LightsService did not drive /sys/class/leds/lcd-backlight/brightness on MT6765, leaving the panel pitch black after wake. Added __system_property_wait threads inside lmkd_cactus syncing debug.tracing.screen_state & screen_brightness directly to sysfs.',
        },
        {
          step: 'Cactus Configurator + floating_feature.xml Bind-Mount',
          detail:
            'Added a post-fs-data bind-mount in vndk.rc for /data/local/floating_feature.xml and built a custom Android app to toggle Samsung blur flags, launcher animation tiers, and cached_apps_freezer.',
        },
      ],
      ru: [
        {
          step: 'VNDK 29 и сборка EROFS с точными правами',
          detail:
            'Добавлен com.android.vndk.v29.apex и симлинки lib/lib64 под вендор ALPS dieD 0.6. Извлечены все 6063 записи fs_config и file_contexts, образ пересобран в EROFS (-zlz4hc, 1.72 ГБ) для раздела /system 2.50 ГБ.',
        },
        {
          step: 'Очистка дублей SELinux CIL',
          detail:
            'Удалены 23 дублирующихся правила genfscon (1 в plat_sepolicy.cil и 22 MTK-правила в system_ext_sepolicy.cil), из-за которых secilc падал на 5-й секунде загрузки.',
        },
        {
          step: 'Нативный демон lmkd_cactus на C',
          detail:
            'Штатный lmkd от Samsung падал на ядре 4.9 без memory.pressure_level, из-за чего ActivityManager засыпал на 1000 мс при каждом касании. Написан лёгкий ARM64-демон на C для /dev/socket/lmkd.',
        },
        {
          step: 'Синхронизация подсветки без нагрузки на CPU',
          detail:
            'LightsService от Samsung не писал в /sys/class/leds/lcd-backlight/brightness на MT6765, поэтому после блокировки экран не загорался. В lmkd_cactus добавлены потоки __system_property_wait для мгновенной записи яркости в sysfs.',
        },
        {
          step: 'Cactus Configurator и bind-mount floating_feature.xml',
          detail:
            'В vndk.rc добавлен bind-mount для /data/local/floating_feature.xml на этапе post-fs-data и написано приложение для переключения размытия Samsung, анимаций и cached_apps_freezer.',
        },
      ],
    },
    installSteps: {
      en: [
        'Ensure your Redmi 6A (cactus) has an unlocked bootloader, OrangeFox Recovery, and ALPS vendor dieD 0.6 (kernel 4.9.337-dieD-v1.1+) installed.',
        'Back up boot, recovery, vbmeta, nvram, nvdata, persist, and protect1/2 before flashing.',
        'Flash vbmeta with AVB verification disabled (flags=0x3) if not already disabled.',
        'Transfer OneUI-Core-4.1-cactus-v8.img to /sdcard/Download/ via MTP.',
        'In OrangeFox: Install → select OneUI-Core-4.1-cactus-v8.img → choose System Image → swipe to flash.',
        'Wipe Dalvik / ART Cache, Cache, and Format Data (required on first install from another ROM).',
        'Reboot System. First boot takes ~2–3 minutes.',
      ],
      ru: [
        'Убедитесь, что на Redmi 6A (cactus) разблокирован загрузчик, установлен OrangeFox Recovery и вендор ALPS dieD 0.6 (ядро 4.9.337-dieD-v1.1+).',
        'Сделайте резервные копии разделов boot, recovery, vbmeta, nvram, nvdata, persist и protect1/2.',
        'Убедитесь, что vbmeta прошит с отключённой проверкой AVB (flags=0x3).',
        'Скопируйте OneUI-Core-4.1-cactus-v8.img в /sdcard/Download/ по MTP.',
        'В OrangeFox: Установка → выберите OneUI-Core-4.1-cactus-v8.img → раздел System Image → прошить.',
        'Очистите Dalvik / ART Cache, Cache и сделайте Format Data (обязательно при переходе с другой прошивки).',
        'Перезагрузите систему. Первый запуск занимает около 2–3 минут.',
      ],
    },
    screenshots: [
      {
        src: '/screenshots/cactus/software_info.png',
        caption: { en: 'Software Info — One UI 4.1 / Android 12 / dieD Kernel', ru: 'Сведения о ПО — One UI 4.1 / Android 12 / ядро dieD' },
      },
      {
        src: '/screenshots/cactus/homescreen.png',
        caption: { en: 'One UI Core 4.1 Home Screen', ru: 'Рабочий стол One UI Core 4.1' },
      },
      {
        src: '/screenshots/cactus/quicksettings.png',
        caption: { en: 'Quick Settings Shade (Wi-Fi & Bluetooth)', ru: 'Шторка быстрых настроек (Wi-Fi и Bluetooth)' },
      },
      {
        src: '/screenshots/cactus/appdrawer.png',
        caption: { en: 'App Drawer', ru: 'Меню приложений' },
      },
      {
        src: '/screenshots/cactus/settings.png',
        caption: { en: 'One UI Settings', ru: 'Настройки One UI' },
      },
    ],
    builds: [
      {
        version: 'OneUI-Core-4.1-cactus-v8',
        type: 'PoC',
        format: 'EROFS (lz4hc)',
        size: '1.72 GiB',
        date: '2026-12-09',
        changelog: {
          en: [
            'Baked native lmkd_cactus + zero-CPU hardware backlight sync into /system/bin/lmkd (fixes lag, Power-button wake, and brightness slider).',
            'Added Cactus Configurator app with floating_feature.xml bind-mount.',
            'Added FOSS Browser (3.5 MB, uses system WebView).',
            'Restored SmartManager_v5 (Battery & Device Care), SmartCapture, BiometricSetting, Finder, Accessibility, PrivacyDashboard, MultiSoundSetting, EasterEgg.',
            'Re-enabled Lock Screen by default and enabled cached_apps_freezer.',
          ],
          ru: [
            'Вшит нативный lmkd_cactus + синхронизация подсветки в /system/bin/lmkd (исправлены лаги, кнопка питания и ползунок яркости).',
            'Добавлено приложение Cactus Configurator с bind-mount для floating_feature.xml.',
            'Добавлен лёгкий браузер FOSS Browser (3.5 МБ).',
            'Возвращены SmartManager_v5, SmartCapture, BiometricSetting, Finder, Accessibility, PrivacyDashboard, MultiSoundSetting, EasterEgg.',
            'Включён экран блокировки по умолчанию и cached_apps_freezer.',
          ],
        },
      },
      {
        version: 'OneUI-Core-4.1-cactus-v7-Lite',
        type: 'PoC',
        format: 'EROFS (lz4hc)',
        size: '1.67 GiB',
        date: '2026-12-09',
        changelog: {
          en: [
            'First interactive boot on 2 GB RAM with GMS, SetupWizard, and heavy Samsung bloat stripped.',
            'Tuned Dalvik heaps, zeroed ART madvise, enabled ro.config.low_ram=true.',
            'Required manual lmkd_cactus launch over ADB (fixed natively in v8).',
          ],
          ru: [
            'Первый интерактивный запуск на 2 ГБ ОЗУ после вырезания GMS, SetupWizard и тяжёлого мусора.',
            'Настроены лимиты Dalvik, обнулён ART madvise, включён ro.config.low_ram=true.',
            'Требовал ручного запуска lmkd_cactus по ADB (исправлено в v8).',
          ],
        },
      },
    ],
  },
  {
    id: 'vince',
    image: '/devices/vince.png',
    hasGsiPatcher: false,
    notice: {
      severity: 'info',
      title: {
        en: 'Dead eMMC / Tethered Boot Note',
        ru: 'Примечание о мёртвой eMMC и загрузке',
      },
      body: {
        en: 'If your internal eMMC is already locked read-only (pre_eol_info: 0x03), boot tethered via fastboot boot USBoot.img. If your eMMC still accepts writes (0x0a/0x0b), flashing USBoot.img once to boot enables untethered microSD boot. Internal modem, dsp, and persist mount read-only so Wi-Fi, Bluetooth, IMEI/RIL, sensors, and camera stay intact.',
        ru: 'Если внутренняя eMMC уже заблокирована в режиме read-only (pre_eol_info: 0x03), запуск выполняется через fastboot boot USBoot.img. Если eMMC ещё принимает запись (0x0a/0x0b), однократная прошивка USBoot.img в boot даёт автономную загрузку с microSD. Внутренние modem, dsp и persist монтируются read-only — Wi-Fi, Bluetooth, IMEI/связь, датчики и камера работают.',
      },
    },
    bootModes: {
      en: [
        { label: 'Fastboot', text: 'With the device powered off, hold', keys: ['Volume Down', 'Power'] },
        { label: 'USBoot Pre-Init Menu', text: 'From Fastboot on your PC, run', code: 'fastboot boot USBoot.img' },
        { label: 'EDL (9008)', text: 'Via Deep Flash cable (D+ shorted to GND) or motherboard testpoint.' },
      ],
      ru: [
        { label: 'Fastboot', text: 'На выключенном устройстве зажмите', keys: ['Volume Down', 'Power'] },
        { label: 'Меню USBoot (Pre-Init)', text: 'Из Fastboot на ПК выполните', code: 'fastboot boot USBoot.img' },
        { label: 'EDL (9008)', text: 'Через Deep Flash кабель (D+ на GND) или тестпоинт на плате.' },
      ],
    },
    manufacturer: 'Xiaomi',
    name: 'Redmi 5 Plus',
    fullName: 'Xiaomi Redmi 5 Plus',
    codename: 'vince',
    releaseTag: 'USBoot-latest',
    releaseAssets: [
      {
        name: 'USBoot.img',
        size: '20.4 MiB',
        sha256: 'a8ef92a62cb8bd73d87cfa02e060bead7552fcc34780ebb7577769f0900f7269',
        url: 'https://github.com/theatlasteam/USBoot/releases/latest',
        desc: {
          en: 'Custom boot image with LVGL pre-init touch menu, USB RNDIS PC Stream, USB OTG & microSD boot support',
          ru: 'Кастомный boot-образ с сенсорным LVGL-меню, загрузкой через PC Stream (USB RNDIS), USB OTG и microSD',
        },
      },
      {
        name: 'USBoot Studio (GitHub Repo)',
        size: 'Source',
        sha256: 'MIT License — Python 3.9+ (zero dependencies)',
        url: 'https://github.com/theatlasteam/USBoot',
        desc: {
          en: 'Material Design 2 WebUI (usboot_webui.py), PC block streamer (usboot_stream.py), and LVGL init source',
          ru: 'Веб-интерфейс Material Design 2 (usboot_webui.py), стример образов (usboot_stream.py) и исходники LVGL init',
        },
      },
    ],
    installGuide: {
      en: [
        {
          shortTitle: 'Requirements',
          title: 'Basic requirements',
          items: [
            'Xiaomi Redmi 5 Plus (<code>vince</code>) with an <strong>unlocked bootloader</strong> (works even if internal eMMC is permanently read-only <code>pre_eol_info: 0x03</code>).',
            'A PC with <code>fastboot</code> and <strong>Python 3.9+</strong> (zero external Python dependencies required).',
            'Clone or download <strong>USBoot</strong> from <code>github.com/theatlasteam/USBoot</code> and download <code>USBoot.img</code> from GitHub Releases.',
            'A <code>vince</code> LineageOS 23.2 (Android 16) ZIP to extract raw <code>system.img</code> and <code>vendor.img</code>.',
          ],
        },
        {
          shortTitle: 'Prepare Images',
          title: 'Preparing system, vendor & userdata images',
          items: [
            'Extract raw <code>system.img</code> and <code>vendor.img</code> from your LineageOS ZIP using <code>brotli</code> + <code>sdat2img.py</code>.',
            'Launch USBoot Studio: <code>python3 usboot_webui.py</code> and open <code>http://127.0.0.1:8080</code>.',
            'Click <strong>New Userdata</strong> inside USBoot Studio to create a blank sparse <code>userdata.img</code>.',
          ],
        },
        {
          shortTitle: 'Fastboot Boot',
          title: 'Booting USBoot.img',
          items: [
            'Put your Redmi 5 Plus into <strong>Fastboot</strong> (<code>Volume Down</code> + <code>Power</code>).',
            'Click <strong>Fastboot Boot</strong> in USBoot Studio, or run <code>fastboot boot USBoot.img</code>.',
            'If your eMMC still accepts writes (<code>0x0a</code>/<code>0x0b</code>), flashing <code>USBoot.img</code> to <code>boot</code> once enables untethered microSD boot.',
          ],
        },
        {
          shortTitle: 'USB Network',
          title: 'Enabling USB RNDIS networking',
          items: [
            'On the phone’s LVGL touch menu, tap <strong>ENABLE USB NET (192.168.42.2)</strong>.',
            'On Linux, configure the USB RNDIS interface: <code>sudo ip addr replace 192.168.42.1/24 dev usb0 && sudo ip link set usb0 up</code>.',
            'On Windows, set the Remote NDIS adapter IPv4 to <code>192.168.42.1</code>, subnet mask <code>255.255.255.0</code>.',
          ],
        },
        {
          shortTitle: 'Boot Android',
          title: 'Starting PC Stream & booting LineageOS 23.2',
          items: [
            'Click <strong>Start PC Stream</strong> in USBoot Studio (or run <code>python3 usboot_stream.py --system system.img --vendor vendor.img --userdata userdata.img</code>).',
            'On the phone, tap <strong>BOOT FROM PC STREAM</strong> to boot Android 16 completely diskless over USB.',
            'Internal read-only <code>modem</code>, <code>dsp</code>, and <code>persist</code> mount automatically so Wi-Fi, Bluetooth, IMEI/RIL, sensors, and camera stay intact.',
          ],
        },
      ],
      ru: [
        {
          shortTitle: 'Требования',
          title: 'Основные требования',
          items: [
            'Xiaomi Redmi 5 Plus (<code>vince</code>) с <strong>разблокированным загрузчиком</strong> (работает даже при мёртвой eMMC в режиме read-only <code>pre_eol_info: 0x03</code>).',
            'ПК с установленным <code>fastboot</code> и <strong>Python 3.9+</strong> (внешние библиотеки Python не нужны).',
            'Скачайте проект <strong>USBoot</strong> с <code>github.com/theatlasteam/USBoot</code> и файл <code>USBoot.img</code> из GitHub Releases.',
            'ZIP-архив LineageOS 23.2 (Android 16) для <code>vince</code> для извлечения <code>system.img</code> и <code>vendor.img</code>.',
          ],
        },
        {
          shortTitle: 'Образы',
          title: 'Подготовка system, vendor и userdata',
          items: [
            'Извлеките raw-образы <code>system.img</code> и <code>vendor.img</code> из архива LineageOS с помощью <code>brotli</code> и <code>sdat2img.py</code>.',
            'Запустите USBoot Studio: <code>python3 usboot_webui.py</code> и откройте <code>http://127.0.0.1:8080</code>.',
            'Создайте пустой <code>userdata.img</code> прямо в веб-интерфейсе кнопкой <strong>«Создать Userdata»</strong>.',
          ],
        },
        {
          shortTitle: 'Fastboot',
          title: 'Запуск USBoot.img',
          items: [
            'Переведите Redmi 5 Plus в <strong>Fastboot</strong> (<code>Громкость вниз</code> + <code>Питание</code>).',
            'Нажмите <strong>Fastboot Boot</strong> в WebUI или выполните <code>fastboot boot USBoot.img</code>.',
            'Если eMMC ещё принимает запись (<code>0x0a</code>/<code>0x0b</code>), можно прошить <code>USBoot.img</code> в раздел <code>boot</code> для автономной загрузки с microSD.',
          ],
        },
        {
          shortTitle: 'USB-сеть',
          title: 'Настройка USB RNDIS',
          items: [
            'В сенсорном LVGL-меню на экране телефона нажмите <strong>ENABLE USB NET (192.168.42.2)</strong>.',
            'На Linux настройте интерфейс: <code>sudo ip addr replace 192.168.42.1/24 dev usb0 && sudo ip link set usb0 up</code>.',
            'На Windows задайте для Remote NDIS IPv4 <code>192.168.42.1</code> и маску <code>255.255.255.0</code>.',
          ],
        },
        {
          shortTitle: 'Загрузка',
          title: 'Запуск PC Stream и Android 16',
          items: [
            'Нажмите <strong>«Запустить стрим»</strong> в WebUI (или выполните <code>python3 usboot_stream.py --system system.img --vendor vendor.img --userdata userdata.img</code>).',
            'На телефоне нажмите <strong>BOOT FROM PC STREAM</strong> — Android 16 загрузится полностью без записи на внутреннюю eMMC.',
            'Внутренние <code>modem</code>, <code>dsp</code> и <code>persist</code> монтируются автоматически в read-only, сохраняя Wi-Fi, Bluetooth, связь/IMEI, датчики и камеру.',
          ],
        },
      ],
    },
    statusType: 'active',
    statusBadge: {
      en: 'Active / USBoot',
      ru: 'Активно / USBoot',
    },
    tagline: {
      en: 'USBoot — Diskless Android 16 (LineageOS 23.2) Boot & Dead eMMC Rescue Toolkit',
      ru: 'USBoot — загрузка Android 16 (LineageOS 23.2) без внутренней eMMC и спасение vince',
    },
    overview: {
      en: 'USBoot revives Xiaomi Redmi 5 Plus (vince) units with worn-out or permanently read-only internal eMMC (pre_eol_info: 0x03 / life_time: 0x0b, common on SK Hynix HCG8a4 chips) by booting LineageOS 23.2 (Android 16) disklessly over USB RNDIS (PC Stream), external USB OTG storage, or microSD. Includes a custom static LVGL touch pre-init menu, network namespace isolation, live root debug shell, and USBoot Studio (a zero-dependency Material Design 2 Python WebUI).',
      ru: 'USBoot возвращает к жизни Xiaomi Redmi 5 Plus (vince) с изношенной или заблокированной в режиме read-only внутренней eMMC (pre_eol_info: 0x03 / life_time: 0x0b, частая проблема чипов SK Hynix HCG8a4), позволяя загружать LineageOS 23.2 (Android 16) по USB RNDIS с ПК (PC Stream), с внешнего USB OTG-накопителя или microSD. Включает сенсорное пре-init меню на LVGL, изоляцию netns, встроенный root-шелл и веб-интерфейс USBoot Studio (Material Design 2 на Python без зависимостей).',
    },
    specs: {
      manufacturer: 'Xiaomi',
      codename: 'vince',
      soc: 'Qualcomm Snapdragon 625 (MSM8953)',
      cpu: '8× Cortex-A53 @ 2.0 GHz (arm64-v8a)',
      gpu: 'Adreno 506',
      ram: '3 / 4 GB LPDDR3',
      storage: 'Dead/RO internal eMMC → PC Stream (USB RNDIS) / USB OTG / microSD',
      display: '5.99" IPS LCD (1080×2160)',
      vendor: 'LineageOS 23.2 (Android 16)',
      kernel: 'USBoot patched ARM64 kernel (SELinux Permissive + FUSE abort protection)',
    },
    working: {
      en: [
        'Diskless PC Stream boot of LineageOS 23.2 (Android 16) over USB RNDIS with 256 KB writeback-cached FUSE',
        'Pre-init LVGL touch menu (aarch64-linux-musl) with LiveBoot kmsg overlay',
        'Automatic read-only mount of internal modem, dsp, and persist (preserves Wi-Fi, Bluetooth, IMEI/RIL, sensors & camera)',
        'USB OTG external drive boot support (sda*)',
        'Network namespace isolation (CLONE_NEWNET) preventing Android netd from dropping USB RNDIS',
        'Live root debug shell (192.168.42.2:10811) with AID_LOG for live logcat & EFS/persist backups',
        'USBoot Studio Material Design 2 WebUI (EN/RU, Dark Mode, live MB/s telemetry, one-click fastboot boot)',
      ],
      ru: [
        'Бездисковая загрузка LineageOS 23.2 (Android 16) в режиме PC Stream по USB RNDIS (FUSE с кэшем 256 КБ)',
        'Сенсорное пре-init меню на LVGL (aarch64-linux-musl) с LiveBoot-логами kmsg',
        'Автоматическое read-only монтирование modem, dsp и persist (сохраняются Wi-Fi, Bluetooth, связь/IMEI, датчики и камера)',
        'Поддержка загрузки с внешнего USB OTG-накопителя (sda*)',
        'Изоляция USB RNDIS в отдельном netns (CLONE_NEWNET) от Android netd',
        'Живой root-шелл (192.168.42.2:10811) с AID_LOG для logcat и бэкапа EFS/persist',
        'Веб-интерфейс USBoot Studio на Material Design 2 (RU/EN, тёмная тема, телеметрия МБ/с, Fastboot Boot в один клик)',
      ],
    },
    broken: {
      en: [
        'Tethered fastboot boot required if internal eMMC is already permanently read-only (0x03)',
        'microSD boot mode (mmcblk1p1/p2/p4) is wired in USBoot.img but not yet tested on physical SD hardware',
      ],
      ru: [
        'При полностью заблокированной в read-only eMMC (0x03) требуется запуск через fastboot boot с ПК или другого телефона',
        'Режим загрузки с microSD (mmcblk1p1/p2/p4) встроен в USBoot.img, но ещё не тестировался на реальной SD-карте',
      ],
    },
    engineeringLog: {
      en: [
        {
          step: 'Pre-Init LVGL Touch Menu & Dynamic fstab.qcom',
          detail:
            'Built a static aarch64-linux-musl init binary with an LVGL touch menu, LiveBoot kmsg overlay, USB RNDIS setup, and runtime fstab.qcom patching to redirect /system, /vendor, and /data to loop0–2, sda*, or mmcblk1p*.',
        },
        {
          step: 'CLONE_NEWNET USB RNDIS Isolation',
          detail:
            'Moved rndis0/usb0 into a private network namespace before execve("/init.real") so Android netd cannot tear down or blackhole the USB block-stream connection during boot.',
        },
        {
          step: 'Binary Kernel Patches (SELinux Permissive & FUSE Abort Protection)',
          detail:
            'Patched sel_write_enforce (0x46e938) to keep SELinux permissive on user (ro.debuggable=0) Android 16 builds, and fuse_conn_abort_write (0x3bc65c) so vdc volume abort_fuse on zygote restarts cannot kill the live FUSE rootfs.',
        },
        {
          step: 'Writable /metadata tmpfs for Android 16 aconfigd',
          detail:
            'Mounted a writable tmpfs on /metadata before SwitchRoot MS_MOVE so Android 16 aconfigd initializes flag storage cleanly without touching dead internal eMMC.',
        },
      ],
      ru: [
        {
          step: 'Сенсорное LVGL-меню и динамический fstab.qcom',
          detail:
            'Написан статический init-бинарник (aarch64-linux-musl) с сенсорным меню LVGL, выводом kmsg, настройкой USB RNDIS и патчингом fstab.qcom на лету для перенаправления /system, /vendor и /data на loop0–2, sda* или mmcblk1p*.',
        },
        {
          step: 'Изоляция USB RNDIS через CLONE_NEWNET',
          detail:
            'Интерфейс rndis0/usb0 вынесен в отдельное сетевое пространство имён до запуска /init.real, чтобы Android netd не мог разорвать FUSE-стриминг во время загрузки.',
        },
        {
          step: 'Бинарные патчи ядра (SELinux Permissive и защита от abort_fuse)',
          detail:
            'Пропатчены sel_write_enforce (0x46e938) для сохранения permissive на user-сборках Android 16 и fuse_conn_abort_write (0x3bc65c), чтобы vdc volume abort_fuse при рестарте zygote не убивал FUSE rootfs.',
        },
        {
          step: 'Записываемый tmpfs на /metadata для aconfigd (Android 16)',
          detail:
            'Монтируется до SwitchRoot MS_MOVE, позволяя Android 16 aconfigd хранить флаги без обращения к мёртвой внутренней eMMC.',
        },
      ],
    },
    installSteps: {
      en: [
        'Download USBoot.img from github.com/theatlasteam/USBoot/releases/latest and clone the USBoot repository.',
        'Extract raw system.img and vendor.img from a vince LineageOS 23.2 ZIP (brotli + sdat2img.py).',
        'Run python3 usboot_webui.py, open http://127.0.0.1:8080, and click New Userdata.',
        'Boot Redmi 5 Plus into Fastboot (Vol- + Power) and click Fastboot Boot (or run fastboot boot USBoot.img).',
        'Tap ENABLE USB NET (192.168.42.2) on the phone and assign 192.168.42.1/24 to the USB RNDIS interface on your PC.',
        'Click Start PC Stream in USBoot Studio, then tap BOOT FROM PC STREAM on the phone.',
      ],
      ru: [
        'Скачайте USBoot.img со страницы github.com/theatlasteam/USBoot/releases/latest и клонируйте репозиторий USBoot.',
        'Извлеките raw-образы system.img и vendor.img из ZIP LineageOS 23.2 для vince (brotli + sdat2img.py).',
        'Запустите python3 usboot_webui.py, откройте http://127.0.0.1:8080 и нажмите «Создать Userdata».',
        'Переведите Redmi 5 Plus в Fastboot (Громкость вниз + Питание) и нажмите Fastboot Boot (или выполните fastboot boot USBoot.img).',
        'Нажмите ENABLE USB NET (192.168.42.2) на телефоне и назначьте IP 192.168.42.1/24 на USB RNDIS-интерфейсе ПК.',
        'Нажмите «Запустить стрим» в USBoot Studio, затем выберите BOOT FROM PC STREAM на телефоне.',
      ],
    },
    screenshots: [],
    builds: [
      {
        version: 'USBoot (LineageOS 23.2 / Android 16)',
        type: 'Active',
        format: 'Boot Image + Python WebUI',
        size: '20.4 MiB',
        date: '2026-12-10',
        changelog: {
          en: [
            'Verified diskless PC Stream boot of LineageOS 23.2 (Android 16) over USB RNDIS with 256 KB writeback FUSE cache.',
            'Added USBoot Studio (Material Design 2 WebUI, EN/RU, Dark Mode, live telemetry, kmsg/logcat viewer, root shell, eMMC inspector).',
            'Added CLONE_NEWNET isolation, SELinux permissive & FUSE abort kernel patches, and /metadata tmpfs for Android 16 aconfigd.',
            'Wired USB OTG (sda*) and experimental microSD (mmcblk1p*) boot paths into LVGL touch pre-init menu.',
          ],
          ru: [
            'Проверена бездисковая загрузка LineageOS 23.2 (Android 16) через PC Stream по USB RNDIS (кэш FUSE 256 КБ).',
            'Добавлен веб-интерфейс USBoot Studio (Material Design 2, RU/EN, тёмная тема, телеметрия, kmsg/logcat, root-шелл, инспектор eMMC).',
            'Добавлены изоляция CLONE_NEWNET, патчи ядра SELinux permissive / abort_fuse и /metadata tmpfs для Android 16 aconfigd.',
            'В LVGL-меню встроены режимы USB OTG (sda*) и экспериментальной загрузки с microSD (mmcblk1p*).',
          ],
        },
      },
    ],
  },
]

export const roadmap = {
  en: [
    { name: 'USBoot — Diskless Android 16 on Redmi 5 Plus (vince, dead eMMC)', status: 'Active' },
    { name: 'Fix Audio & Battery on Redmi 6A (cactus)', status: 'In Progress' },
    { name: 'Nothing OS GSI bring-up on Redmi 6A (cactus)', status: 'Planned' },
    { name: 'XNU / iOS bring-up research (inspired by ios-sweet)', status: 'Research' },
  ],
  ru: [
    { name: 'USBoot — Android 16 без eMMC на Redmi 5 Plus (vince)', status: 'Активно' },
    { name: 'Фикс звука и батареи на Redmi 6A (cactus)', status: 'В работе' },
    { name: 'Запуск Nothing OS GSI на Redmi 6A (cactus)', status: 'В планах' },
    { name: 'Исследование порта XNU / iOS (по мотивам ios-sweet)', status: 'Исследование' },
  ],
}
