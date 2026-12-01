import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Bell, BellOff, Clock3, MapPin, Moon, RefreshCw, Settings2, Sun } from 'lucide-react';

type CalculationMethod = {
  id: number;
  label: string;
};

type PrayerSettings = {
  locationMode: 'device' | 'city';
  city: string;
  country: string;
  method: number;
  school: 0 | 1;
  alertsEnabled: boolean;
};

type AladhanDay = {
  timings: Record<string, string>;
  date: {
    gregorian: {
      day: string;
      month: { number: number };
      year: string;
    };
  };
  meta: {
    timezone: string;
    method?: { name?: string };
  };
};

type PrayerTime = {
  id: string;
  name: string;
  time: Date;
  isPrayer: boolean;
};

const STORAGE_KEY = 'learning-hub-prayer-settings-v1';
const API_BASE = 'https://api.aladhan.com/v1';
const METHODS: CalculationMethod[] = [
  { id: 1, label: 'Karachi' },
  { id: 2, label: 'ISNA' },
  { id: 3, label: 'Muslim World League' },
  { id: 4, label: 'Umm al-Qura' },
  { id: 5, label: 'Egyptian General Authority' },
];
const PRAYERS = [
  { key: 'Fajr', label: 'Fajr', isPrayer: true },
  { key: 'Sunrise', label: 'Sunrise', isPrayer: false },
  { key: 'Dhuhr', label: 'Dhuhr', isPrayer: true },
  { key: 'Asr', label: 'Asr', isPrayer: true },
  { key: 'Maghrib', label: 'Maghrib', isPrayer: true },
  { key: 'Isha', label: 'Isha', isPrayer: true },
] as const;

const DEFAULT_SETTINGS: PrayerSettings = {
  locationMode: 'device',
  city: 'Secunderabad',
  country: 'India',
  method: 1,
  school: 0,
  alertsEnabled: false,
};

function readSettings(): PrayerSettings {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(saved) as Partial<PrayerSettings>;
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
      locationMode: parsed.locationMode === 'city' ? 'city' : 'device',
      method: METHODS.some((method) => method.id === parsed.method) ? parsed.method! : 1,
      school: parsed.school === 1 ? 1 : 0,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function dateKeyInZone(date: Date, timeZone: string): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? '';
  return `${part('year')}-${part('month')}-${part('day')}`;
}

function dateKeyFromApi(day: AladhanDay): string {
  const { day: date, month, year } = day.date.gregorian;
  return `${year}-${String(month.number).padStart(2, '0')}-${String(date).padStart(2, '0')}`;
}

function dateParam(dateKey: string): string {
  const [year, month, day] = dateKey.split('-');
  return `${day}-${month}-${year}`;
}

function addDays(dateKey: string, count: number): string {
  const [year, month, day] = dateKey.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + count));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`;
}

function localDateTime(dateKey: string, rawTime: string, timeZone: string): Date {
  const match = rawTime.match(/^(\d{1,2}):(\d{2})/);
  if (!match) throw new Error(`The prayer-time service returned an invalid time: ${rawTime}`);
  const [year, month, day] = dateKey.split('-').map(Number);
  const target = Date.UTC(year, month - 1, day, Number(match[1]), Number(match[2]));
  let timestamp = target;

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(new Date(timestamp));
    const part = (type: string) => Number(parts.find((item) => item.type === type)?.value);
    const displayed = Date.UTC(
      part('year'),
      part('month') - 1,
      part('day'),
      part('hour'),
      part('minute')
    );
    const difference = target - displayed;
    if (difference === 0) break;
    timestamp += difference;
  }

  return new Date(timestamp);
}

function formatClock(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat(undefined, {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(date);
}

function formatPrayerTime(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat(undefined, {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

function formatCountdown(milliseconds: number): string {
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((value) => String(value).padStart(2, '0')).join(':');
}

async function requestDevicePosition(): Promise<{ latitude: number; longitude: number }> {
  if (!navigator.geolocation) {
    throw new Error('This browser does not support device location. Switch to city location instead.');
  }

  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => resolve({ latitude: coords.latitude, longitude: coords.longitude }),
      (error) => {
        const message =
          error.code === error.PERMISSION_DENIED
            ? 'Location permission was denied. Allow it in your browser settings or use city location.'
            : error.code === error.TIMEOUT
              ? 'The location request timed out. Try again or use city location.'
              : 'Unable to determine device location. Try again or use city location.';
        reject(new Error(message));
      },
      { enableHighAccuracy: false, maximumAge: 15 * 60 * 1000, timeout: 15 * 1000 }
    );
  });
}

export function PrayerTimetable() {
  const [settings, setSettings] = useState<PrayerSettings>(readSettings);
  const [position, setPosition] = useState<{ latitude: number; longitude: number } | null>(null);
  const [locationRequestId, setLocationRequestId] = useState(0);
  const [refreshId, setRefreshId] = useState(0);
  const [today, setToday] = useState<PrayerTime[]>([]);
  const [upcomingDays, setUpcomingDays] = useState<PrayerTime[]>([]);
  const [timezone, setTimezone] = useState(() => Intl.DateTimeFormat().resolvedOptions().timeZone);
  const [locationLabel, setLocationLabel] = useState('Device location');
  const [methodLabel, setMethodLabel] = useState('Karachi');
  const [now, setNow] = useState(() => new Date());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [cityDraft, setCityDraft] = useState(settings.city);
  const [countryDraft, setCountryDraft] = useState(settings.country);
  const [permission, setPermission] = useState<NotificationPermission | 'unsupported'>(() =>
    typeof Notification === 'undefined' ? 'unsupported' : Notification.permission
  );
  const lastAlertId = useRef('');
  const todayDateKey = dateKeyInZone(now, timezone);
  const method = METHODS.find((item) => item.id === settings.method) ?? METHODS[0];

  const saveSettings = useCallback((next: PrayerSettings) => {
    setSettings(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      setError('Prayer preferences could not be saved in this browser.');
    }
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (settings.locationMode !== 'device') {
      setPosition(null);
      setLocationLabel(`${settings.city}, ${settings.country}`);
      return;
    }

    let active = true;
    setError('');
    setLoading(true);
    requestDevicePosition()
      .then((coordinates) => {
        if (active) {
          setPosition(coordinates);
          setLocationLabel('Device location');
        }
      })
      .catch((reason: unknown) => {
        if (active) {
          setPosition(null);
          setError(reason instanceof Error ? reason.message : 'Device location could not be read.');
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [settings.locationMode, settings.city, settings.country, locationRequestId]);

  useEffect(() => {
    if (settings.locationMode === 'device' && !position) return;
    if (settings.locationMode === 'city' && (!settings.city.trim() || !settings.country.trim())) {
      setError('Enter both a city and country for prayer-time calculation.');
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const loadTimings = async () => {
      setLoading(true);
      setError('');

      const requestDay = async (date: string): Promise<AladhanDay> => {
        const base =
          settings.locationMode === 'device' && position
            ? `${API_BASE}/timings/${date}?latitude=${position.latitude}&longitude=${position.longitude}`
            : `${API_BASE}/timingsByCity/${date}?city=${encodeURIComponent(settings.city.trim())}&country=${encodeURIComponent(settings.country.trim())}`;
        const response = await fetch(
          `${base}&method=${settings.method}&school=${settings.school}`,
          { signal: controller.signal }
        );
        if (!response.ok) throw new Error(`Prayer-time service returned HTTP ${response.status}.`);
        const payload = (await response.json()) as { code?: number; status?: string; data?: AladhanDay; message?: string };
        if (payload.code !== 200 || !payload.data) {
          throw new Error(payload.message || `Prayer-time service returned ${payload.status || 'an invalid response'}.`);
        }
        return payload.data;
      };

      try {
        let currentDay = await requestDay(dateParam(todayDateKey));
        const serviceTimezone = currentDay.meta.timezone || timezone;
        const serviceDate = dateKeyFromApi(currentDay);
        const actualLocationDate = dateKeyInZone(now, serviceTimezone);
        if (serviceDate !== actualLocationDate) {
          currentDay = await requestDay(dateParam(actualLocationDate));
        }

        const currentDate = dateKeyFromApi(currentDay);
        const nextDay = await requestDay(dateParam(addDays(currentDate, 1)));
        const resolvedTimezone = currentDay.meta.timezone || timezone;
        const selectedMethod = currentDay.meta.method?.name || method.label;
        const toPrayerTimes = (day: AladhanDay, dateKey: string): PrayerTime[] =>
          PRAYERS.map((prayer) => {
            const value = day.timings[prayer.key];
            if (!value) throw new Error(`Prayer-time service did not return ${prayer.label}.`);
            return {
              id: `${dateKey}-${prayer.key}`,
              name: prayer.label,
              time: localDateTime(dateKey, value, resolvedTimezone),
              isPrayer: prayer.isPrayer,
            };
          });

        setTimezone(resolvedTimezone);
        setMethodLabel(selectedMethod);
        setToday(toPrayerTimes(currentDay, currentDate));
        setUpcomingDays(toPrayerTimes(nextDay, dateKeyFromApi(nextDay)));
        setLoading(false);
      } catch (reason: unknown) {
        if (!controller.signal.aborted) {
          setError(reason instanceof Error ? reason.message : 'Prayer times could not be loaded.');
          setLoading(false);
        }
      }
    };

    void loadTimings();
    return () => controller.abort();
  }, [position, settings.locationMode, settings.city, settings.country, settings.method, settings.school, todayDateKey, refreshId]);

  const nextPrayer = useMemo(
    () =>
      [...today, ...upcomingDays]
        .filter((prayer) => prayer.isPrayer && prayer.time.getTime() > now.getTime())
        .sort((left, right) => left.time.getTime() - right.time.getTime())[0],
    [today, upcomingDays, now]
  );

  useEffect(() => {
    if (!settings.alertsEnabled || permission !== 'granted') return;
    const duePrayer = [...today, ...upcomingDays].find(
      (prayer) =>
        prayer.isPrayer &&
        now.getTime() >= prayer.time.getTime() &&
        now.getTime() < prayer.time.getTime() + 60_000
    );
    if (!duePrayer || lastAlertId.current === duePrayer.id) return;

    lastAlertId.current = duePrayer.id;
    try {
      new Notification(`${duePrayer.name} prayer time`, {
        body: `It is time for ${duePrayer.name} in ${locationLabel}.`,
        tag: duePrayer.id,
      });
    } catch {
      setError('The browser could not display a prayer notification.');
    }
  }, [settings.alertsEnabled, permission, today, upcomingDays, now, locationLabel]);

  const handleDeviceLocation = () => {
    saveSettings({ ...settings, locationMode: 'device' });
    setLocationRequestId((current) => current + 1);
  };

  const handleCityLocation = (event: React.FormEvent) => {
    event.preventDefault();
    saveSettings({
      ...settings,
      locationMode: 'city',
      city: cityDraft.trim(),
      country: countryDraft.trim(),
    });
  };

  const handleAlerts = async () => {
    if (settings.alertsEnabled) {
      saveSettings({ ...settings, alertsEnabled: false });
      return;
    }
    if (typeof Notification === 'undefined') {
      setPermission('unsupported');
      setError('This browser does not support prayer notifications.');
      return;
    }
    try {
      const granted = await Notification.requestPermission();
      setPermission(granted);
      if (granted === 'granted') {
        saveSettings({ ...settings, alertsEnabled: true });
      } else {
        setError(
          granted === 'denied'
            ? 'Notifications are blocked in browser settings.'
            : 'Notification permission was not granted.'
        );
      }
    } catch {
      setError('The browser could not request notification permission.');
    }
  };

  const refresh = () => {
    setNow(new Date());
    setError('');
    if (settings.locationMode === 'device') {
      setPosition(null);
      setLocationRequestId((current) => current + 1);
    } else {
      setRefreshId((current) => current + 1);
    }
  };

  const permissionHelp =
    permission === 'unsupported'
      ? 'Notifications are not supported in this browser.'
      : permission === 'denied'
        ? 'Allow notifications in browser settings, then try again.'
        : 'Reminders work while this page is open; this static app cannot schedule alerts while closed.';

  return (
    <section
      aria-labelledby="prayer-timetable-heading"
      className="bg-[#1E1F3A] text-white rounded-[20px] p-5 sm:p-6 shadow-xl relative overflow-hidden border border-indigo-950/40"
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#8CC81E] flex items-center justify-center text-[#1E1F3A] shrink-0">
            <Moon className="w-4 h-4" />
          </div>
          <div>
            <h2 id="prayer-timetable-heading" className="text-base font-bold text-white">
              Live salah timetable
            </h2>
            <div className="text-[11px] text-[#C4B5FD] font-medium flex items-center gap-1.5 flex-wrap">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#8CC81E]" />
                {locationLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span>{formatClock(now, timezone)}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={refresh}
            aria-label="Refresh prayer timetable"
            title="Refresh prayer timetable"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/15 text-[#C4B5FD]"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button
            type="button"
            onClick={() => setSettingsOpen((open) => !open)}
            aria-expanded={settingsOpen}
            aria-label="Prayer timetable settings"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/15 text-[#C4B5FD]"
          >
            <Settings2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="bg-[#8CC81E] text-[#1E1F3A] rounded-2xl p-3.5 mb-4 flex items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#1E1F3A]/15 flex items-center justify-center shrink-0">
            <Clock3 className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#1E1F3A]/80">
              {nextPrayer ? 'Next salah' : 'Prayer times'}
            </div>
            <div className="text-sm font-black tracking-tight truncate">
              {loading ? 'Loading…' : nextPrayer?.name.toUpperCase() ?? 'UNAVAILABLE'}
            </div>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-xl sm:text-2xl font-black font-mono leading-none tracking-tight">
            {nextPrayer ? formatCountdown(nextPrayer.time.getTime() - now.getTime()) : '--:--:--'}
          </div>
          <div className="text-[10px] font-bold text-[#1E1F3A]/80 mt-1">
            {nextPrayer ? formatPrayerTime(nextPrayer.time, timezone) : 'until next prayer'}
          </div>
        </div>
      </div>

      <div aria-live="polite" className="min-h-5 mb-2 text-[11px] text-[#C4B5FD]">
        {loading
          ? 'Calculating today’s prayer times…'
          : error
            ? error
            : `Calculated by AlAdhan • ${methodLabel} • ${settings.school === 1 ? 'Hanafi' : 'Standard'} Asr`}
      </div>

      <div className="space-y-1">
        {today.map((prayer) => {
          const next = prayer.id === nextPrayer?.id;
          const passed = prayer.time.getTime() <= now.getTime();
          return (
            <div
              key={prayer.id}
              className={`flex items-center justify-between py-2.5 px-3 rounded-xl border ${
                next
                  ? 'bg-[#8CC81E]/20 border-[#8CC81E]/40'
                  : 'border-transparent text-[#C4B5FD]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                {prayer.name === 'Sunrise' ? (
                  <Sun className="w-4 h-4 text-amber-300" />
                ) : (
                  <span className={`w-2 h-2 rounded-full ${next ? 'bg-[#8CC81E]' : 'bg-slate-500'}`} />
                )}
                <span className={`text-xs font-semibold ${next ? 'text-white' : ''}`}>{prayer.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`font-mono text-sm ${next ? 'text-white font-black' : 'text-slate-200'}`}>
                  {formatPrayerTime(prayer.time, timezone)}
                </span>
                <span className="w-14 text-right text-[10px] font-semibold">
                  {next ? 'Next' : passed ? 'Passed' : ''}
                </span>
              </div>
            </div>
          );
        })}
        {!loading && today.length === 0 && !error && (
          <div className="text-xs text-[#C4B5FD] py-3">No prayer times available yet.</div>
        )}
      </div>

      {settingsOpen && (
        <div className="mt-4 p-3 sm:p-4 rounded-xl bg-white/10 space-y-4">
          <div>
            <label className="block text-[11px] font-semibold text-[#C4B5FD] mb-2">Location source</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleDeviceLocation}
                className={`px-3 py-2 rounded-lg text-xs font-semibold ${
                  settings.locationMode === 'device' ? 'bg-[#8CC81E] text-[#1E1F3A]' : 'bg-white/10 text-white'
                }`}
              >
                Use device location
              </button>
              <button
                type="button"
                onClick={() => saveSettings({ ...settings, locationMode: 'city' })}
                className={`px-3 py-2 rounded-lg text-xs font-semibold ${
                  settings.locationMode === 'city' ? 'bg-[#8CC81E] text-[#1E1F3A]' : 'bg-white/10 text-white'
                }`}
              >
                Use city
              </button>
            </div>
          </div>

          {settings.locationMode === 'city' && (
            <form onSubmit={handleCityLocation} className="grid grid-cols-2 gap-2">
              <label className="text-[11px] text-[#C4B5FD]">
                City
                <input
                  value={cityDraft}
                  onChange={(event) => setCityDraft(event.target.value)}
                  className="mt-1 w-full rounded-lg bg-[#1E1F3A] px-3 py-2 text-xs text-white border border-white/15"
                  required
                />
              </label>
              <label className="text-[11px] text-[#C4B5FD]">
                Country
                <input
                  value={countryDraft}
                  onChange={(event) => setCountryDraft(event.target.value)}
                  className="mt-1 w-full rounded-lg bg-[#1E1F3A] px-3 py-2 text-xs text-white border border-white/15"
                  required
                />
              </label>
              <button type="submit" className="col-span-2 rounded-lg bg-white/15 hover:bg-white/20 py-2 text-xs font-semibold">
                Apply location
              </button>
            </form>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <label className="text-[11px] text-[#C4B5FD]">
              Calculation method
              <select
                value={settings.method}
                onChange={(event) => saveSettings({ ...settings, method: Number(event.target.value) })}
                className="mt-1 w-full rounded-lg bg-[#1E1F3A] px-3 py-2 text-xs text-white border border-white/15"
              >
                {METHODS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            </label>
            <label className="text-[11px] text-[#C4B5FD]">
              Asr calculation
              <select
                value={settings.school}
                onChange={(event) => saveSettings({ ...settings, school: Number(event.target.value) as 0 | 1 })}
                className="mt-1 w-full rounded-lg bg-[#1E1F3A] px-3 py-2 text-xs text-white border border-white/15"
              >
                <option value={0}>Standard</option>
                <option value={1}>Hanafi</option>
              </select>
            </label>
          </div>

          <div className="border-t border-white/10 pt-3">
            <p className="mb-3 text-[10px] leading-relaxed text-[#C4B5FD]">
              Device coordinates are sent to AlAdhan for calculations and are not saved by this app.
              Prayer reminders only work while this page is open.
            </p>
            <button
              type="button"
              onClick={() => void handleAlerts()}
              className="inline-flex items-center gap-2 rounded-lg bg-white/15 hover:bg-white/20 px-3 py-2 text-xs font-semibold"
            >
              {settings.alertsEnabled ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
              {settings.alertsEnabled ? 'Turn reminders off' : 'Enable prayer reminders'}
            </button>
            <p className="mt-2 text-[10px] leading-relaxed text-[#C4B5FD]">{permissionHelp}</p>
          </div>
        </div>
      )}

      <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#C4B5FD]/80">
        <span>
          {today.length ? `Today • ${new Intl.DateTimeFormat(undefined, { timeZone: timezone, dateStyle: 'medium' }).format(now)}` : 'Waiting for timetable'}
        </span>
        <a
          href="https://aladhan.com/prayer-times-api"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-white"
        >
          Calculation source: AlAdhan
        </a>
      </div>
    </section>
  );
}
