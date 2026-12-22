import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Lock,
  ImagePlus,
  Clock,
  Tag,
  Info,
  Settings,
  Trash2,
  ArrowUp,
  ArrowDown,
  Check,
  Megaphone,
  Download,
  Upload,
  RotateCcw,
  Plus,
  Sparkles,
} from 'lucide-react';
import { compressImageFile, useSalonCms } from '../context/SalonCmsContext';
import { ROSE_PALETTES } from './PaletteSwitcher';

interface AdminConsoleModalProps {
  open: boolean;
  onClose: () => void;
}

type AdminTab = 'photos' | 'horaires' | 'tarifs' | 'infos' | 'reglages';

export const AdminConsoleModal: React.FC<AdminConsoleModalProps> = ({ open, onClose }) => {
  const {
    data,
    updateData,
    setPalette,
    addGalleryPhoto,
    removeGalleryPhoto,
    moveGalleryPhoto,
    resetDefaults,
    importJson,
  } = useSalonCms();

  const [unlocked, setUnlocked] = useState<boolean>(false);
  const [pinInput, setPinInput] = useState<string>('');
  const [pinError, setPinError] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('photos');
  const [toast, setToast] = useState<string | null>(null);

  // New photo upload state
  const [newTitle, setNewTitle] = useState<string>('');
  const [newCategory, setNewCategory] = useState<string>('Réalisation Salon');
  const [newGroup, setNewGroup] = useState<'coiffure' | 'salon'>('coiffure');
  const [newPrice, setNewPrice] = useState<string>('Dès 90 €');
  const [newNote, setNewNote] = useState<string>('');
  const [uploading, setUploading] = useState<boolean>(false);

  // Add new service quick form
  const [selectedCatIdx, setSelectedCatIdx] = useState<number>(0);
  const [newSvcName, setNewSvcName] = useState<string>('');
  const [newSvcPrice, setNewSvcPrice] = useState<string>('');
  const [newSvcDesc, setNewSvcDesc] = useState<string>('');

  const photoInputRef = useRef<HTMLInputElement>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  const flashToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === data.adminPin) {
      setUnlocked(true);
      setPinError(false);
      setPinInput('');
    } else {
      setPinError(true);
    }
  };

  const handleUploadPhotos = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    setUploading(true);
    try {
      for (const file of files) {
        const compressed = await compressImageFile(file, 1080, 0.84);
        addGalleryPhoto({
          title: newTitle.trim() || 'Nouvelle Réalisation',
          category: newCategory.trim() || (newGroup === 'coiffure' ? 'Réalisation Salon' : 'Le Salon'),
          group: newGroup,
          priceHint: newPrice.trim() || 'Sur Rendez-vous',
          image: compressed,
          note: newNote.trim() || 'Ajoutée depuis l’Espace Doriana.',
        });
      }
      setNewTitle('');
      setNewNote('');
      flashToast(`${files.length} photo${files.length > 1 ? 's' : ''} ajoutée${files.length > 1 ? 's' : ''} à la Galerie 3D !`);
    } catch {
      flashToast('Impossible de lire une des photos.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'le-salon-by-doriana-sauvegarde.json';
    a.click();
    URL.revokeObjectURL(url);
    flashToast('Sauvegarde téléchargée !');
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string' && importJson(reader.result)) {
        flashToast('Sauvegarde restaurée avec succès !');
      } else {
        flashToast('Fichier de sauvegarde invalide.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-[140] overflow-y-auto bg-[#171215]/70 p-2.5 backdrop-blur-lg sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-console-title"
    >
      <div
        className="mx-auto my-2 w-full max-w-4xl overflow-hidden rounded-[28px] border border-[var(--border-accent)] bg-[var(--bg-page)] shadow-[0_40px_120px_-20px_rgba(23,18,21,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="bg-blush-marble marble-veins relative flex items-center justify-between gap-3 border-b border-[var(--border-accent)] px-5 py-4 sm:px-8 sm:py-5">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.26em] text-[var(--rose-vivid)] whitespace-nowrap">
              <Lock className="h-3 w-3" />
              Mini Console Administration
            </p>
            <h2
              id="admin-console-title"
              className="mt-0.5 font-serif-editorial text-[clamp(1.45rem,5.5vw,2.25rem)] font-light text-[var(--ink-primary)] whitespace-nowrap"
            >
              Espace <span className="italic text-rosegold-metallic">Doriana</span>
            </h2>
          </div>

          <button
            onClick={onClose}
            aria-label="Fermer l’administration"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--ink-primary)]/15 bg-white/90 text-[var(--ink-primary)] transition hover:bg-[var(--ink-primary)] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Live Toast Banner */}
        {toast && (
          <div className="flex items-center justify-center gap-2 bg-[var(--ink-primary)] px-4 py-2.5 text-xs font-medium text-white">
            <Check className="h-4 w-4 text-[var(--rose-bright)]" />
            <span>{toast}</span>
          </div>
        )}

        {/* ================================================================= */}
        {/* PIN UNLOCK GATE (Simple 4-digit PIN — default 2026)               */}
        {/* ================================================================= */}
        {!unlocked ? (
          <div className="mx-auto max-w-md px-6 py-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--bg-soft)] text-[var(--rose-vivid)] border border-[var(--border-accent)]">
              <Lock className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-serif-editorial text-3xl font-light text-[var(--ink-primary)]">
              Accès Privé <span className="italic text-[var(--rose-vivid)]">Doriana</span>
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[var(--ink-secondary)]">
              Modifiez vos photos, vos horaires, vos annonces et vos tarifs en quelques clics depuis votre téléphone ou votre ordinateur.
            </p>

            <form onSubmit={handlePinSubmit} className="mt-6 space-y-4">
              <input
                type="password"
                inputMode="numeric"
                maxLength={8}
                placeholder="Code PIN"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError(false);
                }}
                className="w-full rounded-2xl border border-[var(--border-accent)] bg-white px-5 py-3.5 text-center font-brand text-xl tracking-[0.45em] text-[var(--ink-primary)] outline-none focus:border-[var(--rose-vivid)]"
              />
              {pinError && (
                <p className="text-xs font-medium text-[var(--rose-vivid)]">
                  Code incorrect. Essayez le code de démo : <strong>{data.adminPin}</strong>
                </p>
              )}
              <button
                type="submit"
                className="btn-couture w-full rounded-full bg-[var(--ink-primary)] py-3.5 font-brand text-[10px] font-medium uppercase tracking-[0.22em] text-white cursor-pointer"
              >
                Ouvrir ma Console
              </button>
            </form>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 rounded-xl border border-[var(--border-accent)] bg-white px-4 py-2.5 text-[11px] text-[var(--ink-muted)]">
              <span>
                Code PIN démo : <strong className="text-[var(--ink-primary)]">{data.adminPin}</strong> (modifiable dans Réglages)
              </span>
              <button
                type="button"
                onClick={() => {
                  setUnlocked(true);
                  setPinError(false);
                }}
                className="rounded-full bg-[var(--bg-soft)] px-2.5 py-0.5 font-brand text-[9px] font-semibold uppercase tracking-[0.14em] text-[var(--rose-vivid)] hover:bg-[var(--rose-vivid)] hover:text-white transition cursor-pointer"
              >
                Accès 1 clic
              </button>
            </div>
          </div>
        ) : (
          /* ================================================================= */
          /* UNLOCKED ADMIN CONSOLE (Mobile & Desktop Responsive Tabs)         */
          /* ================================================================= */
          <div>
            {/* Single-row scrollable navigation tabs */}
            <div className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto border-b border-[var(--border-accent)] bg-white px-4 py-3 sm:justify-center sm:px-8">
              {(
                [
                  { id: 'photos', label: 'Photos 3D', icon: ImagePlus },
                  { id: 'horaires', label: 'Horaires & Flash', icon: Clock },
                  { id: 'tarifs', label: 'Tarifs', icon: Tag },
                  { id: 'infos', label: 'Infos Salon', icon: Info },
                  { id: 'reglages', label: 'Couleur & PIN', icon: Settings },
                ] as const
              ).map((t) => {
                const Icon = t.icon;
                const active = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 font-brand text-[10px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap transition cursor-pointer ${
                      active
                        ? 'bg-[var(--ink-primary)] text-white shadow-sm'
                        : 'bg-[var(--bg-soft)] text-[var(--ink-secondary)] hover:bg-[var(--rose-soft)]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {t.label}
                  </button>
                );
              })}
            </div>

            <div className="max-h-[72vh] overflow-y-auto p-4 sm:p-7 space-y-6">
              {/* TAB 1: PHOTOS & GALERIE 3D */}
              {activeTab === 'photos' && (
                <div className="space-y-6">
                  {/* Add New Photo Card */}
                  <div className="rounded-[22px] border border-[var(--border-accent)] bg-white p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif-editorial text-2xl text-[var(--ink-primary)]">
                        Ajouter une photo depuis votre téléphone / PC
                      </h3>
                      <Sparkles className="h-4 w-4 text-[var(--rose-vivid)]" />
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        placeholder="Titre (ex: Ombré Blond Bébé)"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        className="rounded-xl border border-[var(--border-accent)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--rose-vivid)]"
                      />
                      <input
                        type="text"
                        placeholder="Tarif affiché (ex: Dès 135 €)"
                        value={newPrice}
                        onChange={(e) => setNewPrice(e.target.value)}
                        className="rounded-xl border border-[var(--border-accent)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--rose-vivid)]"
                      />
                      <select
                        value={newGroup}
                        onChange={(e) => {
                          const g = e.target.value as 'coiffure' | 'salon';
                          setNewGroup(g);
                          setNewCategory(g === 'coiffure' ? 'Réalisation Salon' : 'Le Salon · Baudour');
                        }}
                        className="rounded-xl border border-[var(--border-accent)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--rose-vivid)]"
                      >
                        <option value="coiffure">Catégorie : Réalisation Coiffure</option>
                        <option value="salon">Catégorie : Intérieur du Salon</option>
                      </select>
                      <input
                        type="text"
                        placeholder="Petite description (optionnel)"
                        value={newNote}
                        onChange={(e) => setNewNote(e.target.value)}
                        className="rounded-xl border border-[var(--border-accent)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--rose-vivid)]"
                      />
                    </div>

                    <input
                      ref={photoInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleUploadPhotos}
                      className="hidden"
                    />
                    <button
                      disabled={uploading}
                      onClick={() => photoInputRef.current?.click()}
                      className="btn-couture flex w-full items-center justify-center gap-2 rounded-full bg-[var(--rose-vivid)] py-3.5 font-brand text-[10px] font-semibold uppercase tracking-[0.2em] text-white cursor-pointer disabled:opacity-60"
                    >
                      <ImagePlus className="h-4 w-4" />
                      {uploading ? 'Optimisation 4K en cours...' : 'Choisir une ou plusieurs photos'}
                    </button>
                  </div>

                  {/* Instagram Videos (Reels) Manager */}
                  <div className="rounded-[22px] border border-[var(--border-accent)] bg-white p-5 space-y-3.5">
                    <h3 className="font-serif-editorial text-2xl text-[var(--ink-primary)]">
                      Vidéos / Reels Instagram intégrés
                    </h3>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <label className="block space-y-1">
                        <span className="font-brand text-[9px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                          Vidéo Présentation « Doriana &amp; son équipe »
                        </span>
                        <input
                          type="url"
                          value={data.salonInfo.teamIntroReelUrl}
                          onChange={(e) =>
                            updateData((prev) => ({
                              ...prev,
                              salonInfo: { ...prev.salonInfo, teamIntroReelUrl: e.target.value },
                            }))
                          }
                          placeholder="https://www.instagram.com/p/..."
                          className="w-full rounded-xl border border-[var(--border-accent)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--rose-vivid)]"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="font-brand text-[9px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                          Vidéo Coiffures à la une (Instagram)
                        </span>
                        <input
                          type="url"
                          value={data.salonInfo.featuredReelUrl}
                          onChange={(e) =>
                            updateData((prev) => ({
                              ...prev,
                              salonInfo: { ...prev.salonInfo, featuredReelUrl: e.target.value },
                            }))
                          }
                          placeholder="https://www.instagram.com/p/..."
                          className="w-full rounded-xl border border-[var(--border-accent)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--rose-vivid)]"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Existing Photos Manager */}
                  <div className="space-y-3">
                    <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--ink-muted)]">
                      Photos actives dans la Galerie 3D ({data.gallery.length})
                    </p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {data.gallery.map((photo, idx) => (
                        <div
                          key={photo.id}
                          className="flex items-center gap-3 rounded-2xl border border-[var(--border-accent)] bg-white p-2.5"
                        >
                          <img
                            src={photo.image}
                            alt={photo.title}
                            className="h-16 w-14 shrink-0 rounded-xl object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-[var(--ink-primary)]">
                              {photo.title}
                            </p>
                            <p className="truncate text-[11px] text-[var(--ink-muted)]">
                              {photo.category} · {photo.priceHint}
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-1">
                            <button
                              onClick={() => moveGalleryPhoto(photo.id, -1)}
                              disabled={idx === 0}
                              aria-label="Monter"
                              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-accent)] text-[var(--ink-secondary)] disabled:opacity-30 hover:bg-[var(--bg-soft)] cursor-pointer"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => moveGalleryPhoto(photo.id, 1)}
                              disabled={idx === data.gallery.length - 1}
                              aria-label="Descendre"
                              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-accent)] text-[var(--ink-secondary)] disabled:opacity-30 hover:bg-[var(--bg-soft)] cursor-pointer"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                removeGalleryPhoto(photo.id);
                                flashToast('Photo retirée de la galerie.');
                              }}
                              aria-label="Supprimer"
                              className="flex h-8 w-8 items-center justify-center rounded-full border border-red-200 text-red-500 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: HORAIRES & BANDEAU ANNONCE FLASH */}
              {activeTab === 'horaires' && (
                <div className="space-y-6">
                  {/* Live Top Flash Announcement Bar */}
                  <div className="rounded-[22px] border border-[var(--border-accent)] bg-white p-5 space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2">
                        <Megaphone className="h-4 w-4 text-[var(--rose-vivid)]" />
                        <h3 className="font-serif-editorial text-2xl text-[var(--ink-primary)]">
                          Bandeau Info / Congés / Promo
                        </h3>
                      </div>
                      <button
                        onClick={() => {
                          updateData((prev) => ({
                            ...prev,
                            announcement: {
                              ...prev.announcement,
                              enabled: !prev.announcement.enabled,
                            },
                          }));
                          flashToast('Bandeau mis à jour en direct !');
                        }}
                        className={`rounded-full px-4 py-1.5 font-brand text-[10px] font-semibold uppercase tracking-[0.16em] transition cursor-pointer ${
                          data.announcement.enabled
                            ? 'bg-[var(--rose-vivid)] text-white'
                            : 'bg-[var(--bg-soft)] text-[var(--ink-muted)]'
                        }`}
                      >
                        {data.announcement.enabled ? 'Activé (Visible)' : 'Désactivé'}
                      </button>
                    </div>

                    <textarea
                      rows={2}
                      value={data.announcement.text}
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          announcement: { ...prev.announcement, text: e.target.value },
                        }))
                      }
                      className="w-full rounded-xl border border-[var(--border-accent)] bg-[var(--bg-page)] p-3 text-sm outline-none focus:border-[var(--rose-vivid)]"
                      placeholder="Ex: Fermeture annuelle du 15 au 22 août · Réservez vite sur Salonkee !"
                    />
                  </div>

                  {/* Opening Hours Editor */}
                  <div className="rounded-[22px] border border-[var(--border-accent)] bg-white p-5 space-y-4">
                    <h3 className="font-serif-editorial text-2xl text-[var(--ink-primary)]">
                      Horaires d’ouverture du salon
                    </h3>

                    <div className="space-y-3">
                      {data.salonInfo.hours.map((row, idx) => (
                        <div
                          key={idx}
                          className="grid items-center gap-2.5 rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-page)] p-3 sm:grid-cols-12"
                        >
                          <input
                            type="text"
                            value={row.days}
                            onChange={(e) =>
                              updateData((prev) => {
                                const hours = [...prev.salonInfo.hours];
                                hours[idx] = { ...hours[idx], days: e.target.value };
                                return { ...prev, salonInfo: { ...prev.salonInfo, hours } };
                              })
                            }
                            className="sm:col-span-5 rounded-xl border border-white bg-white px-3 py-2 text-sm font-medium outline-none focus:border-[var(--rose-vivid)]"
                          />
                          <input
                            type="text"
                            value={row.time}
                            onChange={(e) =>
                              updateData((prev) => {
                                const hours = [...prev.salonInfo.hours];
                                hours[idx] = { ...hours[idx], time: e.target.value };
                                return { ...prev, salonInfo: { ...prev.salonInfo, hours } };
                              })
                            }
                            className="sm:col-span-4 rounded-xl border border-white bg-white px-3 py-2 text-sm outline-none focus:border-[var(--rose-vivid)]"
                          />
                          <button
                            onClick={() =>
                              updateData((prev) => {
                                const hours = [...prev.salonInfo.hours];
                                const nextOpen = !hours[idx].open;
                                hours[idx] = {
                                  ...hours[idx],
                                  open: nextOpen,
                                  time: nextOpen
                                    ? hours[idx].time === 'Fermé'
                                      ? '09:00 – 18:00'
                                      : hours[idx].time
                                    : 'Fermé',
                                };
                                return { ...prev, salonInfo: { ...prev.salonInfo, hours } };
                              })
                            }
                            className={`sm:col-span-3 rounded-full py-2 font-brand text-[9px] font-semibold uppercase tracking-[0.16em] cursor-pointer ${
                              row.open
                                ? 'bg-emerald-600 text-white'
                                : 'bg-white text-[var(--ink-muted)] border border-[var(--border-accent)]'
                            }`}
                          >
                            {row.open ? 'Ouvert' : 'Fermé'}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: TARIFS & PRESTATIONS */}
              {activeTab === 'tarifs' && (
                <div className="space-y-5">
                  <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-1">
                    {data.serviceCategories.map((cat, idx) => (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCatIdx(idx)}
                        className={`shrink-0 rounded-full px-4 py-2 font-brand text-[10px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap cursor-pointer ${
                          selectedCatIdx === idx
                            ? 'bg-[var(--ink-primary)] text-white'
                            : 'bg-white border border-[var(--border-accent)] text-[var(--ink-secondary)]'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>

                  {data.serviceCategories[selectedCatIdx] && (
                    <div className="space-y-3">
                      {data.serviceCategories[selectedCatIdx].items.map((item, itemIdx) => (
                        <div
                          key={item.id}
                          className="grid items-center gap-2.5 rounded-2xl border border-[var(--border-accent)] bg-white p-3.5 sm:grid-cols-12"
                        >
                          <input
                            type="text"
                            value={item.name}
                            onChange={(e) =>
                              updateData((prev) => {
                                const cats = prev.serviceCategories.map((c, ci) =>
                                  ci !== selectedCatIdx
                                    ? c
                                    : {
                                        ...c,
                                        items: c.items.map((it, ii) =>
                                          ii === itemIdx ? { ...it, name: e.target.value } : it
                                        ),
                                      }
                                );
                                return { ...prev, serviceCategories: cats };
                              })
                            }
                            className="sm:col-span-6 rounded-xl border border-[var(--border-accent)] bg-[var(--bg-page)] px-3 py-2 text-sm font-medium outline-none focus:border-[var(--rose-vivid)]"
                          />
                          <input
                            type="text"
                            value={item.price}
                            onChange={(e) =>
                              updateData((prev) => {
                                const cats = prev.serviceCategories.map((c, ci) =>
                                  ci !== selectedCatIdx
                                    ? c
                                    : {
                                        ...c,
                                        items: c.items.map((it, ii) =>
                                          ii === itemIdx ? { ...it, price: e.target.value } : it
                                        ),
                                      }
                                );
                                return { ...prev, serviceCategories: cats };
                              })
                            }
                            className="sm:col-span-4 rounded-xl border border-[var(--border-accent)] bg-[var(--bg-page)] px-3 py-2 text-sm font-semibold text-right outline-none focus:border-[var(--rose-vivid)]"
                          />
                          <button
                            onClick={() => {
                              updateData((prev) => {
                                const cats = prev.serviceCategories.map((c, ci) =>
                                  ci !== selectedCatIdx
                                    ? c
                                    : { ...c, items: c.items.filter((_, ii) => ii !== itemIdx) }
                                );
                                return { ...prev, serviceCategories: cats };
                              });
                              flashToast('Prestation supprimée.');
                            }}
                            className="sm:col-span-2 flex h-9 items-center justify-center rounded-xl border border-red-200 text-red-500 hover:bg-red-50 cursor-pointer"
                            aria-label="Supprimer la prestation"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}

                      {/* Add New Service */}
                      <div className="rounded-2xl border border-dashed border-[var(--rose-vivid)]/45 bg-white p-4 space-y-3">
                        <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--rose-vivid)]">
                          + Ajouter une prestation dans {data.serviceCategories[selectedCatIdx].label}
                        </p>
                        <div className="grid gap-2.5 sm:grid-cols-3">
                          <input
                            type="text"
                            placeholder="Nom du soin"
                            value={newSvcName}
                            onChange={(e) => setNewSvcName(e.target.value)}
                            className="rounded-xl border border-[var(--border-accent)] bg-[var(--bg-page)] px-3 py-2 text-sm outline-none"
                          />
                          <input
                            type="text"
                            placeholder="Prix (ex: 45 €)"
                            value={newSvcPrice}
                            onChange={(e) => setNewSvcPrice(e.target.value)}
                            className="rounded-xl border border-[var(--border-accent)] bg-[var(--bg-page)] px-3 py-2 text-sm outline-none"
                          />
                          <input
                            type="text"
                            placeholder="Description courte"
                            value={newSvcDesc}
                            onChange={(e) => setNewSvcDesc(e.target.value)}
                            className="rounded-xl border border-[var(--border-accent)] bg-[var(--bg-page)] px-3 py-2 text-sm outline-none"
                          />
                        </div>
                        <button
                          onClick={() => {
                            if (!newSvcName.trim() || !newSvcPrice.trim()) return;
                            updateData((prev) => {
                              const cats = prev.serviceCategories.map((c, ci) =>
                                ci !== selectedCatIdx
                                  ? c
                                  : {
                                      ...c,
                                      items: [
                                        ...c.items,
                                        {
                                          id: `svc-${Date.now()}`,
                                          name: newSvcName.trim(),
                                          prefix: 'À partir de',
                                          price: newSvcPrice.trim(),
                                          description:
                                            newSvcDesc.trim() || 'Prestation sur rendez-vous en salon.',
                                        },
                                      ],
                                    }
                              );
                              return { ...prev, serviceCategories: cats };
                            });
                            setNewSvcName('');
                            setNewSvcPrice('');
                            setNewSvcDesc('');
                            flashToast('Prestation ajoutée à la carte !');
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink-primary)] px-5 py-2 font-brand text-[10px] font-medium uppercase tracking-[0.18em] text-white cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Ajouter à la Carte
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: INFOS PRATIQUES & COORDONNÉES */}
              {activeTab === 'infos' && (
                <div className="space-y-5">
                  <div className="rounded-[22px] border border-[var(--border-accent)] bg-white p-5 grid gap-4 sm:grid-cols-2">
                    <label className="block space-y-1">
                      <span className="font-brand text-[9px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                        Téléphone
                      </span>
                      <input
                        type="text"
                        value={data.salonInfo.phoneDisplay}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            salonInfo: {
                              ...prev.salonInfo,
                              phoneDisplay: e.target.value,
                              phoneRaw: e.target.value.replace(/\s+/g, ''),
                            },
                          }))
                        }
                        className="w-full rounded-xl border border-[var(--border-accent)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--rose-vivid)]"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="font-brand text-[9px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                        Rue &amp; Numéro
                      </span>
                      <input
                        type="text"
                        value={data.salonInfo.addressLine1}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            salonInfo: { ...prev.salonInfo, addressLine1: e.target.value },
                          }))
                        }
                        className="w-full rounded-xl border border-[var(--border-accent)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--rose-vivid)]"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="font-brand text-[9px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                        Code Postal &amp; Ville
                      </span>
                      <input
                        type="text"
                        value={data.salonInfo.addressLine2}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            salonInfo: { ...prev.salonInfo, addressLine2: e.target.value },
                          }))
                        }
                        className="w-full rounded-xl border border-[var(--border-accent)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--rose-vivid)]"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="font-brand text-[9px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                        Lien Réservation Salonkee
                      </span>
                      <input
                        type="url"
                        value={data.salonInfo.salonkeeUrl}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            salonInfo: { ...prev.salonInfo, salonkeeUrl: e.target.value },
                          }))
                        }
                        className="w-full rounded-xl border border-[var(--border-accent)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--rose-vivid)]"
                      />
                    </label>
                  </div>

                  {/* Team Presentation Bio Editor */}
                  <div className="rounded-[22px] border border-[var(--border-accent)] bg-white p-5 space-y-2.5">
                    <h3 className="font-serif-editorial text-2xl text-[var(--ink-primary)]">
                      Texte de présentation « Doriana &amp; son équipe »
                    </h3>
                    <textarea
                      rows={3}
                      value={data.salonInfo.teamBio}
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          salonInfo: { ...prev.salonInfo, teamBio: e.target.value },
                        }))
                      }
                      className="w-full rounded-xl border border-[var(--border-accent)] bg-[var(--bg-page)] p-3 text-sm outline-none focus:border-[var(--rose-vivid)]"
                    />
                  </div>

                  {/* Practical Rules (Parking, Espèces, 48h...) */}
                  <div className="rounded-[22px] border border-[var(--border-accent)] bg-white p-5 space-y-3">
                    <h3 className="font-serif-editorial text-2xl text-[var(--ink-primary)]">
                      Informations Essentielles (Parking, Paiement, Préavis)
                    </h3>
                    {data.salonInfo.essentials.map((ess, idx) => (
                      <div key={idx} className="grid gap-2 sm:grid-cols-12">
                        <input
                          type="text"
                          value={ess.title}
                          onChange={(e) =>
                            updateData((prev) => {
                              const essentials = [...prev.salonInfo.essentials];
                              essentials[idx] = { ...essentials[idx], title: e.target.value };
                              return { ...prev, salonInfo: { ...prev.salonInfo, essentials } };
                            })
                          }
                          className="sm:col-span-4 rounded-xl border border-[var(--border-accent)] bg-[var(--bg-page)] px-3 py-2 text-sm font-medium outline-none"
                        />
                        <input
                          type="text"
                          value={ess.detail}
                          onChange={(e) =>
                            updateData((prev) => {
                              const essentials = [...prev.salonInfo.essentials];
                              essentials[idx] = { ...essentials[idx], detail: e.target.value };
                              return { ...prev, salonInfo: { ...prev.salonInfo, essentials } };
                            })
                          }
                          className="sm:col-span-8 rounded-xl border border-[var(--border-accent)] bg-[var(--bg-page)] px-3 py-2 text-sm outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 5: PALETTE, CODE PIN & SAUVEGARDE */}
              {activeTab === 'reglages' && (
                <div className="space-y-5">
                  <div className="rounded-[22px] border border-[var(--border-accent)] bg-white p-5 space-y-3">
                    <h3 className="font-serif-editorial text-2xl text-[var(--ink-primary)]">
                      Ambiance Couleur du Site
                    </h3>
                    <div className="grid gap-2.5 sm:grid-cols-3">
                      {ROSE_PALETTES.map((p) => (
                        <button
                          key={p.id}
                          onClick={() => {
                            setPalette(p.id);
                            flashToast(`Ambiance « ${p.label} » activée !`);
                          }}
                          className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition cursor-pointer ${
                            data.palette === p.id
                              ? 'border-[var(--ink-primary)] bg-[var(--bg-soft)] shadow-sm'
                              : 'border-[var(--border-accent)] bg-white hover:border-[var(--rose-vivid)]'
                          }`}
                        >
                          <span className="flex -space-x-1.5 shrink-0">
                            <span className="h-5 w-5 rounded-full border border-white" style={{ backgroundColor: p.dotA }} />
                            <span className="h-5 w-5 rounded-full border border-white" style={{ backgroundColor: p.dotB }} />
                          </span>
                          <span className="text-xs font-semibold text-[var(--ink-primary)]">{p.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[22px] border border-[var(--border-accent)] bg-white p-5 space-y-4">
                    <h3 className="font-serif-editorial text-2xl text-[var(--ink-primary)]">
                      Code PIN &amp; Sauvegarde
                    </h3>

                    <label className="block max-w-xs space-y-1">
                      <span className="font-brand text-[9px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                        Modifier le Code PIN
                      </span>
                      <input
                        type="text"
                        maxLength={8}
                        value={data.adminPin}
                        onChange={(e) =>
                          updateData((prev) => ({ ...prev, adminPin: e.target.value || '2026' }))
                        }
                        className="w-full rounded-xl border border-[var(--border-accent)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm font-semibold tracking-[0.3em] outline-none"
                      />
                    </label>

                    <div className="flex flex-wrap gap-2.5 pt-2">
                      <button
                        onClick={handleExportBackup}
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-primary)] px-5 py-2.5 font-brand text-[10px] font-medium uppercase tracking-[0.18em] text-white cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Exporter Sauvegarde (.json)
                      </button>

                      <input
                        ref={importInputRef}
                        type="file"
                        accept="application/json"
                        onChange={handleImportBackup}
                        className="hidden"
                      />
                      <button
                        onClick={() => importInputRef.current?.click()}
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-white px-5 py-2.5 font-brand text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--ink-primary)] cursor-pointer"
                      >
                        <Upload className="h-3.5 w-3.5 text-[var(--rose-vivid)]" />
                        Importer (.json)
                      </button>

                      <button
                        onClick={() => {
                          resetDefaults();
                          flashToast('Données d’origine restaurées.');
                        }}
                        className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-5 py-2.5 font-brand text-[10px] font-medium uppercase tracking-[0.18em] text-red-600 cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Réinitialiser
                      </button>
                    </div>

                    <p className="text-[11px] leading-relaxed text-[var(--ink-muted)]">
                      Mode démo instantané : toutes vos modifications s’appliquent immédiatement en direct sur votre appareil. Lors de la mise en ligne définitive avec votre nom de domaine, cette console sera reliée en 1 clic à votre espace cloud pour synchroniser les changements sur tous les téléphones de vos clientes.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
