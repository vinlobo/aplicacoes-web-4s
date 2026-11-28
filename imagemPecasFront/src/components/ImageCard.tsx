interface ImageCardProps {
  nome?: string;
  tamanho?: number;
  dataUpload?: string;
  src?: string;
  extension?: string;
}

export const ImageCard: React.FC<ImageCardProps> = ({ nome, dataUpload, src, tamanho = 0, extension }: ImageCardProps) => {

  function download() {
    window.open(src, '_blank')
  }

  return (
    <div className="card relative bg-white shadow-md transition-transform
    easy-in duration-300 transform hover:shadow-lg hover:-translate-y-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img onClick={download} src={src} className="h-56 w-full object-cover cursor-pointer" alt={nome ?? ""} />
      <div className="card-body p-4">
        <h5 className="text-lg font-bold mb-2 text-ink break-words">{nome}</h5>
        <p className="text-muted">{extension}</p>
        <p className="text-muted">{formatBytes(tamanho, 2)}</p>
        <p className="text-muted">{dataUpload}</p>
      </div>
    </div>
  )
}

function formatBytes(bytes: number = 0, decimals = 2) {
  if (!+bytes) return '0 Bytes'

  const k = 1024
  const dm = decimals < 0 ? 0 : decimals
  const sizes = ['Bytes', 'KB', 'MB', 'GB']

  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`
}
