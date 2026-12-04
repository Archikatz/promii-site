/* PROMII HYPERFLUID CONFIG — native scroll (no laggy Lenis) + liquid glass */
try { localStorage.removeItem('promii_hf_stage_override_v4'); } catch (e) {}
window.PROMII_STAGE_CONFIG = {
  defaultAtmosphere: 'AUTO_ADAPTIVE',
  accentPrimary: '#0F9D84',
  accentNeon: '#22E0C8',
  accentGrowth: '#2563EB',
  accentPress: '#C88A1E',
  accentMoments: '#E0533C',
  accentLab: '#0891B2',
  ior: 1.45,
  liquidDistortion: 0.32,
  chromaticDispersion: 0.26,
  scrollVelocitySkew: 0,
  lenisLerp: 1,
  magneticStrength: 0.22,
  audioEnabledDefault: false,
  audioVolume: 0.14,
  useLenis: false
};
