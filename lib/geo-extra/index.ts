// ============ geo-extra — توسعهٔ جغرافیایی اجاره‌بان ============
// اجاره‌بان v2: ۲۰ شهر پایه + ۲۰ شهر (بچ ۱-۴) — همهٔ ۳۱ استان.
// اجاره‌بان v54 (GEO expansion ۱۰۰ شهر): بچ ۵ تا ۱۰ — هر بچ ۱۰ شهر
// جدید = ۶۰ شهر اضافه؛ جمعاً ۱۰۰ شهر. ساختار داده‌ها مو‌به‌مو با CityData
// در lib/city-industry-data.ts است (اعتبارسنجی ساختاری در محل merge انجام
// می‌شود — tsc خطا می‌دهد اگر ناهم‌خوان باشد).
// ----------------------------------------------------------------------------

import { CITIES_BATCH_1 } from "./cities-batch-1";
import { CITIES_BATCH_2 } from "./cities-batch-2";
import { CITIES_BATCH_3 } from "./cities-batch-3";
import { CITIES_BATCH_4 } from "./cities-batch-4";
import { CITIES_BATCH_5 } from "./cities-batch-5";
import { CITIES_BATCH_6 } from "./cities-batch-6";
import { CITIES_BATCH_7 } from "./cities-batch-7";
import { CITIES_BATCH_8 } from "./cities-batch-8";
import { CITIES_BATCH_9 } from "./cities-batch-9";
import { CITIES_BATCH_10 } from "./cities-batch-10";

export const EXTRA_CITIES = [
  ...CITIES_BATCH_1,
  ...CITIES_BATCH_2,
  ...CITIES_BATCH_3,
  ...CITIES_BATCH_4,
  ...CITIES_BATCH_5,
  ...CITIES_BATCH_6,
  ...CITIES_BATCH_7,
  ...CITIES_BATCH_8,
  ...CITIES_BATCH_9,
  ...CITIES_BATCH_10,
];
