import React, { useState } from 'react';
import { Plus, Trash2, Upload } from 'lucide-react';
import {
  CATEGORIES,
  COLOR_SWATCH_MAP,
  FILAMENT_COLORS,
  MATERIALS,
} from '../../data/constants.js';
import { useShop } from '../../store/ShopContext.jsx';

const MAX_PHOTO_BYTES = 1.5 * 1024 * 1024;

export default function ProductManagerPanel() {
  const {
    newProductForm,
    setNewProductForm,
    resetNewProductForm,
    addProduct,
    deleteProduct,
    products,
    uploadError,
    setUploadError,
    isDark,
    inputCls,
    getCategoryLabel,
  } = useShop();

  const [videoUrl, setVideoUrl] = useState('');

  const cardCls = `rounded-xl border p-5 space-y-4 ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`;
  const nestedCardCls = `rounded-xl border p-4 space-y-3 ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-white border-slate-200'}`;
  const inputFieldCls = `w-full rounded-xl border px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}`;
  const mutedText = isDark ? 'text-slate-400' : 'text-slate-500';
  const secondaryButton = `inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-semibold transition ${
    isDark ? 'border-slate-700 hover:bg-slate-800 text-slate-200' : 'border-slate-300 hover:bg-slate-100 text-slate-700'
  }`;

  const update = (patch) => setNewProductForm((form) => ({ ...form, ...patch }));

  const toggleMaterial = (material) => {
    setNewProductForm((form) => {
      const isSelected = form.selectedMaterials.includes(material);
      return {
        ...form,
        selectedMaterials: isSelected
          ? form.selectedMaterials.filter((item) => item !== material)
          : [...form.selectedMaterials, material],
      };
    });
  };

  const toggleColor = (material, color) => {
    setNewProductForm((form) => {
      const current = form.selectedColorsByMaterial[material] || [];
      const next = current.includes(color)
        ? current.filter((item) => item !== color)
        : [...current, color];
      return {
        ...form,
        selectedColorsByMaterial: {
          ...form.selectedColorsByMaterial,
          [material]: next,
        },
      };
    });
  };

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;

    const errors = [];
    files.forEach((file) => {
      if (!file.type.startsWith('image/')) {
        errors.push(`${file.name}: only image files are allowed.`);
        return;
      }
      if (file.size > MAX_PHOTO_BYTES) {
        errors.push(`${file.name}: image must be under 1.5 MB.`);
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        setNewProductForm((form) => ({
          ...form,
          photos: [...form.photos, ev.target.result],
        }));
      };
      reader.onerror = () => setUploadError(`Could not read "${file.name}".`);
      reader.readAsDataURL(file);
    });
    setUploadError(errors.join(' '));
  };

  const removePhoto = (index) => {
    setNewProductForm((form) => ({
      ...form,
      photos: form.photos.filter((_, photoIndex) => photoIndex !== index),
    }));
  };

  const handleAddVideo = () => {
    const url = videoUrl.trim();
    if (!/^https?:\/\//i.test(url)) {
      setUploadError('Video URL must start with http:// or https://.');
      return;
    }
    setUploadError('');
    update({ videos: [...newProductForm.videos, url] });
    setVideoUrl('');
  };

  const removeVideo = (index) => {
    setNewProductForm((form) => ({
      ...form,
      videos: form.videos.filter((_, videoIndex) => videoIndex !== index),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const added = addProduct();
    if (added) setVideoUrl('');
  };

  return (
    <div className={cardCls}>
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
          Product Manager
        </h3>
        <p className={`text-xs mt-1 ${mutedText}`}>
          Add new catalogue products or remove existing ones.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <label className="block sm:col-span-2">
            <span className="text-xs font-semibold block mb-1">Product Name</span>
            <input
              type="text"
              required
              value={newProductForm.name}
              onChange={(e) => update({ name: e.target.value })}
              placeholder="e.g. Precision Planetary Gearbox"
              className={inputFieldCls}
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold block mb-1">Category</span>
            <select
              value={newProductForm.category}
              onChange={(e) => update({ category: e.target.value })}
              className={inputFieldCls}
            >
              {CATEGORIES.filter((category) => category !== 'All').map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-semibold block mb-1">Base Price (₹)</span>
            <input
              type="number"
              min={1}
              step="any"
              required
              value={newProductForm.basePrice}
              onChange={(e) => update({ basePrice: e.target.value })}
              placeholder="499"
              className={inputFieldCls}
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold block mb-1">Opening Stock</span>
            <input
              type="number"
              min={0}
              step={1}
              value={newProductForm.openingStock}
              onChange={(e) => update({ openingStock: e.target.value })}
              placeholder="30"
              className={inputFieldCls}
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold block mb-1">Lead Time</span>
            <input
              type="text"
              value={newProductForm.leadTime}
              onChange={(e) => update({ leadTime: e.target.value })}
              placeholder="48h Dispatch"
              className={inputFieldCls}
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold block mb-1">Dimensions</span>
            <input
              type="text"
              value={newProductForm.dimensions}
              onChange={(e) => update({ dimensions: e.target.value })}
              placeholder="60 × 45 × 30 mm"
              className={inputFieldCls}
            />
          </label>

          <label className="block sm:col-span-2">
            <span className="text-xs font-semibold block mb-1">Description</span>
            <textarea
              rows={2}
              value={newProductForm.description}
              onChange={(e) => update({ description: e.target.value })}
              placeholder="Describe the part, use case, and finish..."
              className={inputFieldCls}
            />
          </label>
        </div>

        <div className="space-y-3">
          <span className="text-xs font-semibold block">Allowed Materials</span>
          <div className="flex flex-wrap gap-2">
            {MATERIALS.map((material) => {
              const isSelected = newProductForm.selectedMaterials.includes(material);
              return (
                <button
                  key={material}
                  type="button"
                  onClick={() => toggleMaterial(material)}
                  aria-pressed={isSelected}
                  className={`px-3.5 py-1.5 rounded-lg border text-xs font-semibold transition ${
                    isSelected
                      ? 'border-cyan-400 bg-cyan-500/15 text-cyan-400'
                      : isDark
                        ? 'border-slate-700 text-slate-300'
                        : 'border-slate-300 text-slate-700'
                  }`}
                >
                  {material}
                </button>
              );
            })}
          </div>

          {newProductForm.selectedMaterials.map((material) => {
            const activeColors = newProductForm.selectedColorsByMaterial[material] || [];
            const palette = FILAMENT_COLORS[material] || ['BLACK', 'WHITE'];
            return (
              <div key={material} className={nestedCardCls}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                    {material}
                  </span>
                  <label className="flex items-center gap-2 text-xs">
                    <span className={mutedText}>Price Adjustment (₹)</span>
                    <input
                      type="number"
                      step="any"
                      value={newProductForm.materialPriceAdj[material] ?? 0}
                      onChange={(e) =>
                        update({
                          materialPriceAdj: {
                            ...newProductForm.materialPriceAdj,
                            [material]: e.target.value,
                          },
                        })
                      }
                      className={`w-24 rounded-lg border px-2.5 py-1.5 text-xs outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}`}
                    />
                  </label>
                </div>
                <div>
                  <span className={`text-[11px] block mb-1.5 ${mutedText}`}>Available Colors</span>
                  <div className="flex flex-wrap gap-2">
                    {palette.map((color) => {
                      const isSelected = activeColors.includes(color);
                      return (
                        <button
                          key={color}
                          type="button"
                          onClick={() => toggleColor(material, color)}
                          aria-pressed={isSelected}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-medium transition ${
                            isSelected
                              ? 'border-cyan-400 bg-cyan-500/15 text-cyan-400'
                              : isDark
                                ? 'border-slate-700 text-slate-300'
                                : 'border-slate-300 text-slate-700'
                          }`}
                        >
                          <span
                            className="w-3 h-3 rounded-full border border-slate-500/60"
                            style={{ backgroundColor: COLOR_SWATCH_MAP[color] || '#94a3b8' }}
                          />
                          {color}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className={nestedCardCls}>
            <span className="text-xs font-semibold block">Product Photos</span>
            <label className={`flex items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-3 cursor-pointer text-xs font-semibold transition ${
              isDark
                ? 'border-slate-700 hover:border-cyan-400 text-slate-200'
                : 'border-slate-300 hover:border-cyan-500 text-slate-700'
            }`}>
              <Upload className="w-4 h-4 text-cyan-400" />
              Upload photos (max 1.5 MB each)
              <input
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handlePhotoUpload}
              />
            </label>
            {newProductForm.photos.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {newProductForm.photos.map((photo, index) => (
                  <div key={index} className="relative">
                    <img
                      src={photo}
                      alt={`Product photo ${index + 1}`}
                      className={`w-16 h-16 object-cover rounded-lg border ${isDark ? 'border-slate-700' : 'border-slate-300'}`}
                    />
                    <button
                      type="button"
                      onClick={() => removePhoto(index)}
                      title="Remove photo"
                      aria-label="Remove photo"
                      className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className={nestedCardCls}>
            <span className="text-xs font-semibold block">Videos &amp; YouTube Links</span>
            <div className="flex items-center gap-2">
              <input
                type="url"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="https://.../demo.mp4"
                className={`flex-1 min-w-0 rounded-xl border px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}`}
              />
              <button type="button" onClick={handleAddVideo} className={secondaryButton}>
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
            {newProductForm.videos.length > 0 && (
              <div className="space-y-1.5">
                {newProductForm.videos.map((video, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-1.5 text-xs ${
                      isDark ? 'border-slate-800 bg-slate-950/60' : 'border-slate-200 bg-slate-50'
                    }`}
                  >
                    <span className="truncate">{video}</span>
                    <button
                      type="button"
                      onClick={() => removeVideo(index)}
                      title="Remove video"
                      aria-label="Remove video"
                      className="text-slate-400 hover:text-red-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <label className="block">
              <span className={`text-[11px] block mb-1 ${mutedText}`}>
                YouTube links (one URL per line)
              </span>
              <textarea
                rows={2}
                value={newProductForm.youtubeLinksText}
                onChange={(e) => update({ youtubeLinksText: e.target.value })}
                placeholder="https://www.youtube.com/watch?v=..."
                className={`w-full rounded-xl border px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}`}
              />
            </label>
          </div>
        </div>

        {uploadError && <p className="text-xs font-medium text-red-400">{uploadError}</p>}

        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            className="flex-1 min-w-[160px] py-2.5 px-5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-amber-500 via-teal-500 to-cyan-500 hover:opacity-95 shadow-lg transition"
          >
            Add Product
          </button>
          <button
            type="button"
            onClick={() => {
              resetNewProductForm();
              setVideoUrl('');
              setUploadError('');
            }}
            className={secondaryButton}
          >
            Reset Form
          </button>
        </div>
      </form>

      <div className="space-y-2.5">
        <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
          Catalogue Products ({products.length})
        </h4>
        <div className="space-y-2">
          {products.map((product) => (
            <div
              key={product.id}
              className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5 ${
                isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="min-w-0">
                <div className="font-semibold text-sm truncate">{product.name}</div>
                <div className={`text-xs mt-0.5 ${mutedText}`}>
                  {getCategoryLabel(product.category)} • ₹{product.price} • {product.stock} ({product.openingStock ?? 30})
                </div>
              </div>
              <button
                type="button"
                onClick={() => deleteProduct(product.id)}
                title="Delete product"
                aria-label={`Delete ${product.name}`}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${
                  isDark
                    ? 'border-slate-700 text-slate-300 hover:border-red-500/50 hover:text-red-400'
                    : 'border-slate-300 text-slate-700 hover:border-red-400 hover:text-red-600'
                }`}
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
