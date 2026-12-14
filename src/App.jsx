import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthScreen from './components/AuthScreen';
import UploadScreen from './components/UploadScreen';
import MapView from './components/MapView';
import LeadSidebar from './components/LeadSidebar';
import GeocodingProgress from './components/GeocodingProgress';
import TopBar from './components/TopBar';
import ZoneLegend from './components/ZoneLegend';
import ZoneFilter from './components/ZoneFilter';
import LayerToggle from './components/LayerToggle';
import TabBar from './components/TabBar';
import DialerView from './components/DialerView';
import VoipSetup from './components/VoipSetup';
import TemplateSettingsSheet from './components/TemplateSettingsSheet';
import SheetsView from './components/SheetsView';
import { useTwilioConfig } from './hooks/useTwilioConfig';
import { useQuoConfig } from './hooks/useQuoConfig';
import { useDialerSettings } from './hooks/useDialerSettings';
import BgGeocodingBanner from './components/BgGeocodingBanner';
import { geocodeLeads, geocodeAddress, hasMapPin } from './utils/geocode';
import { useLeadPhotos } from './hooks/useLeadPhotos';
import { lookupProperty } from './utils/propertyLookup';
import { assignZones } from './utils/assignZones';
import { saveLeads as lsSave, loadLeads as lsLoad, clearLeads as lsClear } from './utils/storage';
import { useZoningData } from './hooks/useZoningData';
import { useRegionalZoning } from './hooks/useRegionalZoning';
import { useAuth } from './hooks/useAuth';
import { auth } from './firebase';
import { useFirestoreLeads } from './hooks/useFirestoreLeads';
import { useOrgPool } from './hooks/useOrgPool';
import { useSellerPortalSync } from './hooks/useSellerPortalSync';
import TeamPoolPanel from './components/TeamPoolPanel';
import MyListsPanel from './components/MyListsPanel';
import LeadInfoModal from './components/LeadInfoModal';
import { useLeadLists } from './hooks/useLeadLists';
import { parseCSV } from './utils/parseCSV';
import { isFirebaseConfigured } from './firebase';
import './App.css';

export default function App() {
  const navigate = useNavigate();
  const {
    user, loading: authLoading, error: authError,
    setError: setAuthError,
    signInWithGoogle, signInWithEmail, signUpWithEmail,
    resetPassword, signOutUser,
  } = useAuth();
  const uid = user?.uid ?? null;
  const {
    org, members, isTeamMode, activeOrgId,
    createOrg, joinOrg, leaveOrg, usePersonalLeads,
    error: orgError, setError: setOrgError,
  } = useOrgPool(uid, user?.email ?? '');
  const editor = uid ? { uid, email: user?.email ?? '' } : null;
  const {
    loadLeads: fsLoad, saveLeads: fsSave, clearLeads: fsClear,
    logCall, getTodayCallLogs, getLeadActivity,
  } = useFirestoreLeads(uid, activeOrgId, editor);
  const { syncPortal } = useSellerPortalSync(uid, activeOrgId);
  const {
    config: twilioConfig,
    loading: twilioLoading,
    isReady: twilioReady,
    hasCredentials: twilioHasCredentials,
    saveConfig: saveTwilioConfig,
    testCredentials,
    fetchWebhooks,
    webhooks,
    sendSms,
    scheduleAppointmentSms,
    cancelScheduledAppointmentSms,
    sending: twilioSending,
    error: smsError,
    setError: setSmsError,
    templates: twilioTemplates,
  } = useTwilioConfig(uid);
  const {
    config: quoConfig,
    isReady: quoReady,
    hasCredentials: quoHasCredentials,
    saveConfig: saveQuoConfig,
    testCredentials: testQuoCredentials,
    sendSms: sendQuoSms,
    sending: quoSending,
    error: quoError,
    setError: setQuoError,
    templates: quoTemplates,
  } = useQuoConfig(uid);
  const {
    templates: dialerTemplates,
    agentName: dialerAgentName,
    missedCallTemplate: dialerMissedTemplate,
    saveSettings: saveDialerSettings,
  } = useDialerSettings(uid);

  const voipReady = quoReady || twilioReady;
  const voipProvider = quoReady ? 'quo' : (twilioReady ? 'twilio' : null);
  const voipHasCredentials = quoHasCredentials || twilioHasCredentials;
  const voipConfig = quoReady ? quoConfig : twilioConfig;
  const sendVoipSms = quoReady ? sendQuoSms : sendSms;
  const activeSmsSending = quoReady ? quoSending : twilioSending;
  const activeSmsError = quoReady ? quoError : smsError;

  const [leads, setLeads]                       = useState(null);
  const [selectedId, setSelectedId]             = useState(null);
  const [geocoding, setGeocoding]               = useState(false);
  const [geocodeDone, setGeocodeDone]           = useState(0);
  const [geocodeSuccesses, setGeocodeSuccesses] = useState(0);
  const [zoneFilter, setZoneFilter]             = useState(null);
  const [eugeneVisible, setEugeneVisible]       = useState(true);
  const [enabledCounties, setEnabledCounties]   = useState(new Set());
  const [showLayerPanel, setShowLayerPanel]     = useState(false);
  const [mapBounds, setMapBounds]               = useState(null);
  const [mapZoom, setMapZoom]                   = useState(11);
  const [activeTab, setActiveTab]               = useState('map');
  const [todayCalls, setTodayCalls]             = useState([]);
  const [dialerJumpId, setDialerJumpId]         = useState(null);
  const [voipSetupOpen, setVoipSetupOpen]       = useState(false);
  const [templatesOpen, setTemplatesOpen]       = useState(false);
  const [templatesBusy, setTemplatesBusy]       = useState(false);
  const [teamOpen, setTeamOpen]                 = useState(false);
  // Background (non-blocking) geocoding for "X missing → tap to finish"
  const [bgGeocoding, setBgGeocoding]           = useState(false);
  const [bgDone, setBgDone]                     = useState(0);
  const [bgTotal, setBgTotal]                   = useState(0);
  const bgAbortRef                              = useRef(null);
  const abortRef = useRef(null);
  const leadsCacheRef                           = useRef({});
  const sessionInitRef                          = useRef(null);
  const enrichingRef                            = useRef(false);

  const {
    listAll, loadList, saveList, createList, deleteList,
    getActiveListId, setActiveListId: setStoredActiveListId,
    migrateLegacyLeads,
  } = useLeadLists(uid);

  const [listsMeta, setListsMeta]               = useState([]);
  const [activeListId, setActiveListId]         = useState(null);
  const [myListsOpen, setMyListsOpen]           = useState(false);
  const [listsLoading, setListsLoading]         = useState(false);
  const [infoModal, setInfoModal]               = useState(null);

  const persistActiveListId = useCallback(async (listId) => {
    await setStoredActiveListId(listId);
    setActiveListId(listId);
  }, [setStoredActiveListId]);

  const handleSaveTemplates = useCallback(async (patch) => {
    setTemplatesBusy(true);
    try {
      await saveDialerSettings(patch);
      if (quoConfig) await saveQuoConfig(patch);
      if (twilioConfig) await saveTwilioConfig(patch);
    } finally {
      setTemplatesBusy(false);
    }
  }, [saveDialerSettings, saveQuoConfig, saveTwilioConfig, quoConfig, twilioConfig]);

  const { geojson: eugeneGeojson, loading: eugeneLoading } = useZoningData();
  const { uploadPhoto, deletePhoto } = useLeadPhotos(uid);
  const { geojson: regionalGeojson, loading: regionalLoading } = useRegionalZoning(mapBounds, mapZoom, enabledCounties);

  const refreshListsMeta = useCallback(async () => {
    setListsLoading(true);
    try {
      const items = await listAll();
      setListsMeta(items);
      return items;
    } finally {
      setListsLoading(false);
    }
  }, [listAll]);

  // ── Load leads on mount / auth / team pool switch (background) ───────────
  useEffect(() => {
    if (authLoading) return;
    const sessionKey = `${uid ?? 'anon'}|${activeOrgId ?? ''}|${isTeamMode}`;
    if (sessionInitRef.current === sessionKey) return;
    sessionInitRef.current = sessionKey;
    let cancelled = false;
    async function init() {
      try {
        if (uid && isFirebaseConfigured && isTeamMode) {
          const fsLeads = await fsLoad();
          if (!cancelled) {
            setLeads(fsLeads ?? []);
            setActiveListId(null);
          }
          return;
        }
        if (uid && isFirebaseConfigured) {
          const items = await refreshListsMeta();
          if (cancelled) return;
          let listId = await getActiveListId();
          if (!listId && items.length) listId = items[0].id;
          if (!listId) {
            const legacy = await fsLoad();
            if (legacy?.length) listId = await migrateLegacyLeads(legacy);
            if (listId) await refreshListsMeta();
          }
          if (cancelled) return;
          if (listId) {
            activateListLeads(listId, { savePrevious: false });
            return;
          }
          setLeads(null);
          return;
        }
        const items = await listAll();
        if (cancelled) return;
        setListsMeta(items);
        let listId = await getActiveListId();
        if (!listId && items.length) listId = items[0].id;
        if (listId) {
          activateListLeads(listId, { savePrevious: false });
          return;
        }
        const saved = lsLoad();
        setLeads(saved?.length ? saved : null);
      } catch (e) {
        console.error('[init]', e);
        if (!cancelled) setLeads(null);
      }
    }
    init();
    return () => { cancelled = true; };
  }, [uid, authLoading, activeOrgId, isTeamMode]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Persist leads ────────────────────────────────────────────────────────
  useEffect(() => {
    if (!leads) return;
    if (geocoding) return;
    if (uid && isFirebaseConfigured && isTeamMode) { fsSave(leads); return; }
    if (activeListId) {
      leadsCacheRef.current[activeListId] = leads;
      saveList(activeListId, { leads });
      return;
    }
    if (!uid || !isFirebaseConfigured) lsSave(leads);
  }, [leads, activeListId, isTeamMode, geocoding]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Zone assignment (once per lead — empty string means "no zone found") ─
  useEffect(() => {
    if (!leads || !eugeneGeojson) return;
    if (!leads.some((l) => hasMapPin(l) && l.zoneCode === undefined)) return;
    setLeads((prev) => {
      if (!prev?.some((l) => hasMapPin(l) && l.zoneCode === undefined)) return prev;
      return assignZones(prev, eugeneGeojson);
    });
  }, [leads, eugeneGeojson]);

  // ── Today's call log (for dialer stats) ─────────────────────────────────
  useEffect(() => {
    if (!uid || !isFirebaseConfigured) return;
    getTodayCallLogs().then(setTodayCalls).catch(() => {});
  }, [uid]); // eslint-disable-line react-hooks/exhaustive-deps

  const normalizeImportedLeads = useCallback((parsed) => parsed.map((l) => ({
    ...l,
    status: l.status || 'New',
    notes: l.notes || '',
    callCount: l.callCount ?? 0,
    smsCount: l.smsCount ?? 0,
    smsCountsByPhone: l.smsCountsByPhone ?? {},
    doNotCall: l.doNotCall ?? false,
    doNotText: l.doNotText ?? false,
    smsOptOut: l.smsOptOut ?? false,
  })), []);

  const activateListLeads = useCallback(async (listId, { savePrevious = false } = {}) => {
    if (listId === activeListId && leads?.length) {
      setMyListsOpen(false);
      return;
    }

    if (savePrevious && activeListId && leads) {
      const prevId = activeListId;
      const snapshot = leads;
      leadsCacheRef.current[prevId] = snapshot;
      saveList(prevId, { leads: snapshot }).catch((e) => console.error('[lists] save', e));
    }
    await persistActiveListId(listId);

    let rows = leadsCacheRef.current[listId];
    if (!rows) {
      const doc = await loadList(listId);
      rows = doc?.leads ?? [];
      leadsCacheRef.current[listId] = rows;
    }

    setSelectedId(null);
    setZoneFilter(null);
    setMyListsOpen(false);
    setActiveTab('map');
    setLeads(rows.length ? rows : null);

    const needsGeocode = rows.some((l) => !hasMapPin(l) && l._addressForGeocode?.trim());
    if (!needsGeocode) {
      enrichLeadsFromPublicRecords(rows);
      return;
    }

    setGeocodeDone(0);
    setGeocodeSuccesses(0);
    setGeocoding(true);
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    try {
      const geocoded = await geocodeLeads(
        rows,
        (done, _, successes) => { setGeocodeDone(done); setGeocodeSuccesses(successes); },
        ctrl.signal,
        (partial) => setLeads(partial),
      );
      setLeads(geocoded);
      leadsCacheRef.current[listId] = geocoded;
      await saveList(listId, { leads: geocoded });
      enrichLeadsFromPublicRecords(geocoded);
    } finally {
      setGeocoding(false);
    }
  }, [activeListId, leads, loadList, persistActiveListId, saveList]);

  // ── Lead handlers ────────────────────────────────────────────────────────
  const handleLeadsLoaded = useCallback(async (result) => {
    const parsed = result?.leads ?? result;
    if (!Array.isArray(parsed) || !parsed.length) return;

    const initial = normalizeImportedLeads(parsed);
    setSelectedId(null);
    setZoneFilter(null);
    setGeocodeDone(0);
    setGeocodeSuccesses(0);
    setMyListsOpen(false);
    setActiveTab('map');
    setLeads(initial);
    setGeocoding(true);

    const ctrl = new AbortController();
    abortRef.current = ctrl;
    const geocoded = await geocodeLeads(
      initial,
      (done, _, successes) => { setGeocodeDone(done); setGeocodeSuccesses(successes); },
      ctrl.signal,
      (partial) => setLeads(partial),
    );
    enrichLeadsFromPublicRecords(geocoded);

    if (uid && isFirebaseConfigured && !isTeamMode) {
      const listName = result.fileName?.replace(/\.[^.]+$/, '') || 'Imported list';
      const headers = parsed[0]?._headers ?? [];
      try {
        const listId = await createList({
          name: listName,
          fileName: result.fileName || '',
          headers,
          selectedHeaders: headers,
          previewRows: parsed.slice(0, 5).map((l) => l._raw ?? l),
          leads: [],
        });
        await persistActiveListId(listId);
        leadsCacheRef.current[listId] = geocoded;
        await saveList(listId, { leads: geocoded, name: listName, leadCount: geocoded.length });
        await refreshListsMeta();
      } catch (e) {
        console.error('[MyLists] save after import:', e);
      }
    }
    setLeads(geocoded);
    setGeocoding(false);
  }, [uid, createList, isTeamMode, normalizeImportedLeads, persistActiveListId, refreshListsMeta, saveList]);

  const switchList = useCallback(async (listId) => {
    setMyListsOpen(false);
    await activateListLeads(listId, { savePrevious: listId !== activeListId });
  }, [activeListId, activateListLeads]);

  const handleDeleteList = useCallback(async (listId) => {
    const wasActive = activeListId === listId;
    setListsMeta((prev) => prev.filter((l) => l.id !== listId));
    delete leadsCacheRef.current[listId];

    try {
      await deleteList(listId);
    } catch (e) {
      console.error('[deleteList]', e);
      await refreshListsMeta();
      return;
    }

    if (wasActive) {
      const items = await refreshListsMeta();
      if (items[0]) {
        await activateListLeads(items[0].id, { savePrevious: false });
      } else {
        await persistActiveListId(null);
        setLeads(null);
      }
    }
  }, [activeListId, deleteList, refreshListsMeta, activateListLeads, persistActiveListId]);

  const handleAddListFile = useCallback(async (file) => {
    setMyListsOpen(false);
    try {
      const result = await parseCSV(file);
      if (!result.leads?.length) return;
      await handleLeadsLoaded({ ...result, fileName: file.name });
    } catch (e) {
      console.error('[import]', e);
    }
  }, [handleLeadsLoaded]);

  // Background enrichment: Lane County taxlot data — batched to avoid map flicker
  async function enrichLeadsFromPublicRecords(geocodedLeads) {
    if (enrichingRef.current) return;
    const mapped = geocodedLeads.filter((l) => hasMapPin(l) && !l.publicRecord);
    if (!mapped.length) return;

    enrichingRef.current = true;
    const pending = new Map();
    try {
      for (const lead of mapped) {
        try {
          const rec = await lookupProperty(lead.geocoded.lat, lead.geocoded.lng);
          if (rec) pending.set(lead.id, rec);
        } catch { /* silent fail per lead */ }
        await new Promise((r) => setTimeout(r, 200));
      }
      if (pending.size) {
        setLeads((prev) => prev?.map((l) => (
          pending.has(l.id) ? { ...l, publicRecord: pending.get(l.id) } : l
        )) ?? prev);
      }
    } finally {
      enrichingRef.current = false;
    }
  }

  const handleSkipGeocode = useCallback(() => { abortRef.current?.abort(); setGeocoding(false); }, []);
  const handleSelectLead  = useCallback((id) => setSelectedId((p) => (p === id ? null : id)), []);
  const getIdToken = useCallback(async () => {
    const current = auth.currentUser;
    if (!current) throw new Error('Sign in required');
    return current.getIdToken();
  }, []);

  const handleUpdateLead  = useCallback((id, patch) => {
    setLeads((prev) => {
      const next = prev.map((l) => {
        if (l.id !== id) return l;
        const updated = {
          ...l,
          ...patch,
          ...(user?.email ? { lastEditedBy: user.email } : {}),
        };
        if (updated.sellerDeal?.enabled) {
          syncPortal(updated).catch(() => {});
        }
        return updated;
      });
      return next;
    });
  }, [user?.email, syncPortal]);

  const handleLogCall = useCallback(async (callData) => {
    if (uid && isFirebaseConfigured) {
      await logCall({
        ...callData,
        createdByEmail: user?.email ?? '',
        createdByUid: uid,
      });
      getTodayCallLogs().then(setTodayCalls).catch(() => {});
    }
  }, [uid, user?.email, logCall, getTodayCallLogs]);

  const handleBoundsChange = useCallback((bounds, zoom) => { setMapBounds(bounds); setMapZoom(zoom); }, []);

  // Resume geocoding — processes one lead at a time, updates the map
  // immediately after each address resolves (no waiting for all to finish).
  const handleResumeGeocoding = useCallback(async () => {
    if (bgGeocoding || !leads) return;

    // Leads that still need geocoding — must have an address to try
    const pending = leads.filter((l) => !hasMapPin(l) && l._addressForGeocode?.trim());

    console.log('[resumeGeocode] Pending leads:', pending.length);
    if (pending.length === 0) {
      console.warn('[resumeGeocode] No pending leads found. Checking why...');
      // Debug: show a sample of leads and their geocode status
      leads.slice(0, 5).forEach((l) => {
        console.log(`  Lead ${l.id}: geocoded=${JSON.stringify(l.geocoded)}, addr=${l._addressForGeocode}`);
      });
      return;
    }

    setBgGeocoding(true);
    setBgDone(0);
    setBgTotal(pending.length);

    const ctrl = new AbortController();
    bgAbortRef.current = ctrl;

    for (let i = 0; i < pending.length; i++) {
      if (ctrl.signal.aborted) {
        console.log('[resumeGeocode] Stopped after', i, 'leads');
        break;
      }

      const lead = pending[i];
      console.log(`[resumeGeocode] ${i + 1}/${pending.length}: "${lead._addressForGeocode}"`);

      const geo = await geocodeAddress(lead._addressForGeocode);

      if (geo) {
        console.log(`[resumeGeocode] ✓ ${lead._addressForGeocode} → ${geo.lat}, ${geo.lng}`);
        setLeads((prev) =>
          prev.map((l) => l.id === lead.id ? { ...l, geocoded: geo } : l),
        );
        // Enrich with public records in background
        lookupProperty(geo.lat, geo.lng).then(rec => {
          if (rec) setLeads(prev => prev.map(l => l.id === lead.id ? { ...l, publicRecord: rec } : l));
        }).catch(() => {});
      } else {
        console.warn(`[resumeGeocode] ✗ Failed: "${lead._addressForGeocode}"`);
      }

      setBgDone(i + 1);

      // Respect Nominatim rate limit (1 req/sec)
      if (i < pending.length - 1 && !ctrl.signal.aborted) {
        await new Promise((r) => setTimeout(r, 1100));
      }
    }

    setBgGeocoding(false);
    console.log('[resumeGeocode] Complete');
  }, [bgGeocoding, leads]);

  const handleStopBgGeocoding = useCallback(() => {
    bgAbortRef.current?.abort();
    setBgGeocoding(false);
  }, []);

  // Navigate from Sheets or Sidebar → Dialer for a specific lead
  const handleDialLead = useCallback((id) => {
    setDialerJumpId(id);
    setActiveTab('dialer');
  }, []);

  // Navigate from Dialer or Sidebar → Sheets (highlight that lead)
  const handleViewInSheets = useCallback((id) => {
    if (id != null) setSelectedId(id);
    setActiveTab('sheets');
  }, []);

  // Navigate from Sheets → Map (select + fly to that lead)
  const handleViewOnMap = useCallback((id) => {
    setSelectedId(id);
    setActiveTab('map');
  }, []);
  const handleToggleCounty = useCallback((id) => {
    setEnabledCounties((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  // ── Auth loading ─────────────────────────────────────────────────────────
  if (authLoading) {
    return (
      <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:'100dvh', background:'#0d1117', color:'#8b949e', fontSize:'15px' }}>
        Loading…
      </div>
    );
  }

  // ── Auth gate (sign in OR sign up) ───────────────────────────────────────
  if (!user && isFirebaseConfigured) {
    return (
      <AuthScreen
        onSignInGoogle={signInWithGoogle}
        onSignInEmail={signInWithEmail}
        onSignUp={signUpWithEmail}
        onResetPassword={resetPassword}
        error={authError}
        setError={setAuthError}
      />
    );
  }

  // ── Shared props ─────────────────────────────────────────────────────────
  const selectedLead  = leads?.find((l) => l.id === selectedId) ?? null;
  const geocodedCount = leads?.filter(hasMapPin).length ?? 0;
  const anyZoningOn   = eugeneVisible || enabledCounties.size > 0;

  const mapProps = {
    leads: leads ?? [], selectedId, onSelectLead: handleSelectLead,
    zoningGeojson: eugeneGeojson, zoningVisible: eugeneVisible,
    regionalGeojson, regionalVisible: enabledCounties.size > 0,
    zoneFilter, onBoundsChange: handleBoundsChange,
    fitKey: activeListId ?? (leads?.length ? 'loaded' : 'empty'),
  };

  const unmappedCount = (leads?.length ?? 0) - geocodedCount;

  const activeListMeta = listsMeta.find((l) => l.id === activeListId);

  const topBarProps = {
    leadCount: leads?.length ?? 0, geocodedCount,
    zoningVisible: anyZoningOn,
    onToggleZoning: () => setShowLayerPanel((p) => !p),
    zoningLoading: eugeneLoading,
    onOpenLists: !isTeamMode ? () => setMyListsOpen(true) : undefined,
    activeListName: !isTeamMode ? activeListMeta?.name : null,
    onResumeGeocoding: unmappedCount > 0 && !bgGeocoding ? handleResumeGeocoding : undefined,
    bgGeocoding,
    teamLabel: isTeamMode ? org?.name : null,
    onOpenTeam: uid ? () => setTeamOpen(true) : undefined,
  };

  return (
    <div className="app-shell">
      <TopBar {...topBarProps} />

      {/* ── Background geocoding banner — floats above all tabs ──────── */}
      {bgGeocoding && (
        <BgGeocodingBanner
          done={bgDone}
          total={bgTotal}
          onCancel={handleStopBgGeocoding}
        />
      )}

      {/* ── Map tab ──────────────────────────────────────────────────── */}
      {activeTab === 'map' && (
        <div className="map-area">
          {!leads ? (
            <>
              <MapView {...mapProps} />
              {showLayerPanel && (
                <LayerToggle
                  eugeneOn={eugeneVisible} onToggleEugene={() => setEugeneVisible((v) => !v)}
                  enabledCounties={enabledCounties} onToggleCounty={handleToggleCounty}
                  regionalLoading={regionalLoading}
                />
              )}
              <ZoneLegend visible={anyZoningOn && !eugeneLoading} />
              <UploadScreen onLeadsLoaded={handleLeadsLoaded} />
            </>
          ) : (
            <>
              <MapView {...mapProps} />
              {showLayerPanel && (
                <LayerToggle
                  eugeneOn={eugeneVisible} onToggleEugene={() => setEugeneVisible((v) => !v)}
                  enabledCounties={enabledCounties} onToggleCounty={handleToggleCounty}
                  regionalLoading={regionalLoading}
                />
              )}
              <ZoneFilter leads={leads} zoneFilter={zoneFilter} onChange={setZoneFilter} />
              <ZoneLegend visible={anyZoningOn && !eugeneLoading} />
              {geocoding && (
                <GeocodingProgress
                  done={geocodeDone} total={leads.length}
                  successes={geocodeSuccesses} onSkip={handleSkipGeocode}
                />
              )}
              <LeadSidebar
                lead={selectedLead}
                onClose={() => setSelectedId(null)}
                onUpdate={handleUpdateLead}
                onSyncPortal={syncPortal}
                onViewInSheets={() => handleViewInSheets(selectedLead?.id)}
                onShowInfo={() => setInfoModal({ lead: selectedLead })}
                getIdToken={getIdToken}
              />
            </>
          )}
        </div>
      )}

      {/* ── Sheets tab ───────────────────────────────────────────────── */}
      {activeTab === 'sheets' && (
        <div className="dialer-area">
          <SheetsView
            leads={leads ?? []}
            selectedId={selectedId}
            isTeamMode={isTeamMode}
            onDialLead={handleDialLead}
            onSelectLead={handleSelectLead}
            onViewOnMap={handleViewOnMap}
            onUpdateLead={handleUpdateLead}
            onShowInfo={(lead) => setInfoModal({ lead })}
            getIdToken={getIdToken}
          />
        </div>
      )}

      {/* ── Dialer tab ───────────────────────────────────────────────── */}
      {activeTab === 'dialer' && (
        <div className="dialer-area">
          <DialerView
            leads={leads ?? []}
            onUpdateLead={handleUpdateLead}
            onSyncPortal={syncPortal}
            onLogCall={handleLogCall}
            todayCalls={todayCalls}
            jumpToId={dialerJumpId}
            onViewInSheets={handleViewInSheets}
            onUploadPhoto={uploadPhoto}
            onDeletePhoto={deletePhoto}
            voipReady={voipReady}
            voipHasCredentials={voipHasCredentials}
            voipConfig={voipConfig}
            dialerTemplates={dialerTemplates}
            voipProvider={voipProvider}
            onOpenTemplates={() => setTemplatesOpen(true)}
            onOpenVoipSetup={() => {
              setSmsError(null);
              setQuoError(null);
              setVoipSetupOpen(true);
            }}
            onSendSms={sendVoipSms}
            scheduleAppointmentSms={scheduleAppointmentSms}
            cancelScheduledAppointmentSms={cancelScheduledAppointmentSms}
            fetchLeadActivity={getLeadActivity}
            smsSending={activeSmsSending}
            smsError={activeSmsError}
            onShowInfo={(lead) => setInfoModal({ lead })}
            getIdToken={getIdToken}
            emailTemplates={voipConfig?.emailTemplates ?? twilioConfig?.emailTemplates}
            agentName={dialerAgentName}
          />
        </div>
      )}

      <TeamPoolPanel
        open={teamOpen}
        onClose={() => { setTeamOpen(false); setOrgError(null); }}
        org={org}
        members={members}
        isTeamMode={isTeamMode}
        error={orgError}
        onCreateOrg={createOrg}
        onJoinOrg={joinOrg}
        onLeaveOrg={leaveOrg}
        onUsePersonal={usePersonalLeads}
      />

      <TemplateSettingsSheet
        open={templatesOpen}
        onClose={() => setTemplatesOpen(false)}
        templates={dialerTemplates}
        agentName={dialerAgentName}
        missedCallTemplate={dialerMissedTemplate}
        onSave={handleSaveTemplates}
        busy={templatesBusy}
      />

      <VoipSetup
        open={voipSetupOpen}
        onClose={() => setVoipSetupOpen(false)}
        initialTab={twilioHasCredentials && !quoHasCredentials ? 'twilio' : 'quo'}
        quoProps={{
          config: quoConfig,
          saveConfig: saveQuoConfig,
          testCredentials: testQuoCredentials,
          isReady: quoReady,
          hasCredentials: quoHasCredentials,
        }}
        twilioProps={{
          config: twilioConfig,
          saveConfig: saveTwilioConfig,
          testCredentials,
          fetchWebhooks,
          webhooks,
          uid,
          isReady: twilioReady,
          hasCredentials: twilioHasCredentials,
        }}
      />

      <MyListsPanel
        open={myListsOpen}
        onClose={() => setMyListsOpen(false)}
        lists={listsMeta}
        activeListId={activeListId}
        loading={listsLoading}
        onSelectList={switchList}
        onDeleteList={handleDeleteList}
        onAddList={handleAddListFile}
        onShowListInfo={async (item) => {
          const doc = await loadList(item.id);
          setInfoModal({ listMeta: { ...item, ...doc } });
        }}
      />

      <LeadInfoModal
        open={!!infoModal}
        onClose={() => setInfoModal(null)}
        lead={infoModal?.lead}
        listMeta={infoModal?.listMeta}
      />

      <TabBar
        activeTab={activeTab}
        onChange={setActiveTab}
        user={user}
        onSignOut={() => { signOutUser(); navigate('/'); }}
      />
    </div>
  );
}
