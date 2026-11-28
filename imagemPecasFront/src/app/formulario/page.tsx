'use client'

import { Template } from '@/components'
import { useImageService } from '@/resources/image/image.service'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

const FORMATOS_ACEITOS = ['image/png', 'image/jpeg', 'image/gif'];
const TAMANHO_MAXIMO = 30 * 1024 * 1024; // 30MB, o mesmo limite configurado no back-end

interface Notificacao {
  tipo: 'sucesso' | 'erro';
  texto: string;
}

export default function FormularioPage() {
  const useService = useImageService();
  const [nome, setNome] = useState<string>("");
  const [tags, setTags] = useState<string>("");
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [notificacao, setNotificacao] = useState<Notificacao | null>(null);
  const [formKey, setFormKey] = useState<number>(0);
  const previewRef = useRef<string>("");

  useEffect(() => {
    return () => {
      if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    }
  }, []);

  function limparPreview() {
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    previewRef.current = "";
    setPreview("");
  }

  function selecionarArquivo(file: File | undefined) {
    if (!file) return;
    if (!FORMATOS_ACEITOS.includes(file.type)) {
      limparPreview();
      setArquivo(null);
      setNotificacao({ tipo: 'erro', texto: "Formato inválido. Envie uma imagem PNG, JPEG ou GIF." });
      return;
    }
    if (file.size > TAMANHO_MAXIMO) {
      limparPreview();
      setArquivo(null);
      setNotificacao({ tipo: 'erro', texto: "O arquivo é maior que o limite de 30 MB." });
      return;
    }
    limparPreview();
    previewRef.current = URL.createObjectURL(file);
    setPreview(previewRef.current);
    setArquivo(file);
    setNotificacao(null);
  }

  function onDrop(event: React.DragEvent) {
    event.preventDefault();
    selecionarArquivo(event.dataTransfer.files[0]);
  }

  async function salvar(event: React.FormEvent) {
    event.preventDefault();
    const listaTags = tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);

    if (!arquivo) {
      setNotificacao({ tipo: 'erro', texto: "Selecione uma imagem." });
      return;
    }
    if (!nome.trim()) {
      setNotificacao({ tipo: 'erro', texto: "Informe o nome da imagem." });
      return;
    }
    if (listaTags.length === 0) {
      setNotificacao({ tipo: 'erro', texto: "Informe ao menos uma tag." });
      return;
    }

    const dados = new FormData();
    dados.append("file", arquivo);
    dados.append("name", nome.trim());
    dados.append("tags", listaTags.join(','));

    setLoading(true);
    setNotificacao(null);
    try {
      await useService.salvar(dados);
      setNotificacao({ tipo: 'sucesso', texto: "Imagem enviada com sucesso!" });
      setNome("");
      setTags("");
      setArquivo(null);
      limparPreview();
      setFormKey(formKey + 1);
    } catch {
      setNotificacao({ tipo: 'erro', texto: "Não foi possível enviar a imagem. Verifique se o back-end está no ar." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Template loading={loading}>
      <section className="bg-white p-6 sm:p-8">
        <h1 className="text-4xl mb-8">Nova imagem</h1>

        <form onSubmit={salvar} noValidate className="flex flex-col gap-6">
          <div>
            <label htmlFor="nome" className="block mb-2 font-bold">Nome</label>
            <input id="nome" type="text" value={nome} placeholder="Ex.: placa mãe"
              onChange={event => setNome(event.target.value)} className="field" />
          </div>

          <div>
            <label htmlFor="tags" className="block mb-2 font-bold">Tags</label>
            <input id="tags" type="text" value={tags} placeholder="Separe por vírgula. Ex.: hardware, pc"
              onChange={event => setTags(event.target.value)} className="field" />
          </div>

          <div>
            <span className="block mb-2 font-bold">Imagem</span>
            <label
              htmlFor="arquivo"
              onDragOver={event => event.preventDefault()}
              onDrop={onDrop}
              className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-ink p-6 cursor-pointer text-center hover:bg-[#eceefa]">
              {preview
                ? /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={preview} alt="Pré-visualização" className="max-h-64 object-contain" />
                : <span>Clique para escolher ou arraste uma imagem aqui</span>}
              <span className="text-muted text-sm">
                {arquivo ? `${arquivo.name} (${(arquivo.size / 1024).toFixed(1)} KB)` : "PNG, JPEG ou GIF, até 30 MB"}
              </span>
            </label>
            <input
              key={formKey}
              id="arquivo"
              type="file"
              accept="image/png,image/jpeg,image/gif"
              onChange={event => selecionarArquivo(event.target.files?.[0])}
              className="sr-only" />
          </div>

          <p
            role="status"
            className={`min-h-6 ${notificacao?.tipo === 'erro' ? 'text-danger' : 'text-success'}`}>
            {notificacao?.texto}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:justify-end">
            <Link href="/galeria" className="btn btn-outline">Voltar</Link>
            <button type="submit" className="btn" disabled={loading}>Salvar</button>
          </div>
        </form>
      </section>
    </Template>
  );
}
