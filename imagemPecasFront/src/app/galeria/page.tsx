'use client'

import { Template, ImageCard } from '@/components'
import { Image } from '@/resources/image/image.resource'
import { useImageService } from '@/resources/image/image.service'
import { useState } from 'react';
import Link from 'next/link';

export default function GaleriaPage() {
  const useService = useImageService();
  const [images, setImages] = useState<Image[]>([]);
  const [query, setQuery] = useState<string>("");
  const [extension, setExtension] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [erro, setErro] = useState<string>("");

  async function searchImages() {
    setLoading(true);
    setErro("");
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500)); //pra segurar um tempo
      const result = await useService.buscar(query, extension);
      setImages(result);
    } catch {
      setErro("Não foi possível buscar as imagens. Verifique se o back-end está no ar.");
    } finally {
      setLoading(false);
    }
  }

  function renderImageCard(image: Image) {
    return (
      <ImageCard
        key={image.url}
        nome={image.name}
        src={image.url}
        tamanho={image.size}
        extension={image.extension}
        dataUpload={image.uploadDate} />
    )
  }

  function renderImageCards() {
    return images.map(renderImageCard);
  }

  return (
    <Template loading={loading}>
      <section className="flex flex-col sm:flex-row gap-3 mb-8">
        <input type="text"
          onChange={event => setQuery(event.target.value)}
          placeholder="Buscar por nome ou tag"
          aria-label="Buscar por nome ou tag"
          className="field sm:flex-1 min-w-0 !py-3" />
        <select
          onChange={event => setExtension(event.target.value)}
          aria-label="Formato"
          className="field sm:!w-auto !py-3">
          <option value="">Todos os formatos</option>
          <option value="PNG">PNG</option>
          <option value="JPG">JPG</option>
          <option value="GIF">GIF</option>
        </select>
        <button className="btn whitespace-nowrap" onClick={searchImages}>Buscar</button>
        <Link href="/formulario" className="btn whitespace-nowrap !bg-white !text-ink hover:!bg-[#eceefa]">Nova imagem</Link>
      </section>

      <p role="alert" className="text-white mb-4 empty:hidden">{erro}</p>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {
          renderImageCards()
        }
      </section>
    </Template>
  );
}
