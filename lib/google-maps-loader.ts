export type LatLngAltitudeLiteral = {
  lat: number;
  lng: number;
  altitude?: number;
};

export type Camera3D = {
  center: LatLngAltitudeLiteral;
  range: number;
  tilt: number;
  heading: number;
};

export type Map3DElementInstance = HTMLElement & {
  flyCameraTo(options: { endCamera: Camera3D; durationMillis: number }): void;
};

export type Maps3DLibrary = {
  Map3DElement: new (options: Record<string, unknown>) => Map3DElementInstance;
};

type GoogleMapsGlobal = {
  maps?: {
    importLibrary(name: "maps3d"): Promise<Maps3DLibrary>;
  };
};

const CALLBACK_NAME = "__heyberkshireMaps3DReady";

let pending: Promise<Maps3DLibrary> | null = null;

export function getGoogleMapsApiKey(): string | undefined {
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY?.trim();
  return key ? key : undefined;
}

export function loadMaps3DLibrary(apiKey: string): Promise<Maps3DLibrary> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Maps can only load in the browser"));
  }
  if (pending) return pending;

  pending = new Promise<Maps3DLibrary>((resolve, reject) => {
    const win = window as unknown as Record<string, unknown> & {
      google?: GoogleMapsGlobal;
    };

    const finish = () => {
      const importLibrary = win.google?.maps?.importLibrary;
      if (!importLibrary) {
        reject(new Error("Google Maps loaded without importLibrary"));
        return;
      }
      importLibrary("maps3d").then(resolve, reject);
    };

    win[CALLBACK_NAME] = () => {
      delete win[CALLBACK_NAME];
      finish();
    };

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(
      apiKey,
    )}&v=weekly&loading=async&callback=${CALLBACK_NAME}`;
    script.onerror = () => {
      delete win[CALLBACK_NAME];
      script.remove();
      reject(new Error("Google Maps script failed to load"));
    };
    document.head.appendChild(script);
  }).catch((error: unknown) => {
    pending = null;
    throw error;
  });

  return pending;
}
