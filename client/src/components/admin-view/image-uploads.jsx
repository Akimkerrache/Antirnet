import { UploadCloudIcon, XIcon } from 'lucide-react'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { useEffect, useRef, useState } from 'react'
import { Button } from '../ui/button'
import { Skeleton } from '../ui/skeleton'
import api from '@/api/api'
import PropTypes from 'prop-types'
import { useToast } from '@/components/ui/use-toast'

function ProductImageUpload({
  uploadedImageUrls, // tableau des images ddeja uploades
  setUploadedImageUrls, // fonction pour mettre a jour les images uploades
  imageLoadingState, 
  setImageLoadingState, 
  isEditMode,
  isCustomStyling = false,
}) {
  const inputRef = useRef(null)
  const [imageFiles, setImageFiles] = useState([]) // fichiers selectionnés avant upload
  const { toast } = useToast() // notifications utilisateur

 
  function handleImageFileChange(event) {
    const selectedFiles = Array.from(event.target.files)
    const totalImages =
      selectedFiles.length + imageFiles.length + uploadedImageUrls.length
    if (totalImages > 5) {
      toast({
        title: 'Vous pouvez ajouter un maximum de 5 images',
        variant: 'destructive',
      })
      return
    }
    setImageFiles((prev) => [...prev, ...selectedFiles])
  }

  // Drag & Drop
  function handleDragOver(event) {
    event.preventDefault()
  }

  function handleDrop(event) {
    event.preventDefault()
    const droppedFiles = Array.from(event.dataTransfer.files)
    const totalImages =
      droppedFiles.length + imageFiles.length + uploadedImageUrls.length
    if (totalImages > 5) {
      toast({
        title: 'Vous pouvez ajouter un maximum de 5 images',
        variant: 'destructive',
      })
      return
    }
    setImageFiles((prev) => [...prev, ...droppedFiles])
  }


  // Supprimer une image ddeja uploadee
  function handleRemoveUploadedImage(index) {
    const newUrls = [...uploadedImageUrls]
    newUrls.splice(index, 1)
    setUploadedImageUrls(newUrls)
  }

  
  async function uploadImages() {
    if (imageFiles.length === 0) return
    setImageLoadingState(true)
    const uploadedUrls = [...uploadedImageUrls]

    for (const file of imageFiles) {
      const data = new FormData()
      data.append('my_files', file)
      try {
        const response = await api.post('/admin/products/upload-images', data)
        if (response?.data?.success) {
          uploadedUrls.push(...response.data.images)
        }
      } catch (err) {
        console.error('Upload failed:', err)
      }
    }

    setUploadedImageUrls(uploadedUrls)
    setImageFiles([]) //  vider le state apres upload
    setImageLoadingState(false)
  }

  // Effet qui declenche l'upload des qu’un fichier est sélectionné
  useEffect(() => {
    if (imageFiles.length > 0) {
      uploadImages()
    }
  }, [imageFiles])

  return (
    <div className={`w-full mt-4 ${isCustomStyling ? '' : 'max-w-md mx-auto'}`}>
      <Label className="text-lg font-semibold mb-2 block">Upload Images</Label>
      <div
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`${isEditMode ? 'opacity-60' : ''} border-2 border-dashed rounded-lg p-4`}>
        <Input
          id="image-upload"
          type="file"
          multiple
          className="hidden"
          ref={inputRef}
          onChange={handleImageFileChange}
          disabled={isEditMode}
        />
        <Label
          htmlFor="image-upload"
          className={`${isEditMode ? 'cursor-not-allowed' : ''} flex flex-col items-center justify-center h-32 cursor-pointer`}>
          <UploadCloudIcon className="w-10 h-10 text-muted-foreground mb-2" />
          <span>Drag & drop or click to upload images (1 à 5)</span>
        </Label>

        {/* Affichage fichiers en cours d'upload */}
        {imageLoadingState && <Skeleton className="h-10 bg-gray-100 mt-2" />}

        {/* Affichage images uploadées */}
        <div className="mt-2 grid grid-cols-3 gap-2">
          {uploadedImageUrls.map((url, index) => (
            <div key={index} className="relative">
              <img
                src={url}
                alt={`uploaded-${index}`}
                className="w-full h-24 object-cover rounded"
              />
              {!isEditMode && (
                <Button
                  size="icon"
                  variant="ghost"
                  className="absolute top-1 right-1 text-red-500"
                  onClick={() => handleRemoveUploadedImage(index)}>
                  <XIcon className="w-4 h-4" />
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

ProductImageUpload.propTypes = {
  uploadedImageUrls: PropTypes.array.isRequired,
  setUploadedImageUrls: PropTypes.func.isRequired,
  imageLoadingState: PropTypes.bool.isRequired,
  setImageLoadingState: PropTypes.func.isRequired,
  isEditMode: PropTypes.bool,
  isCustomStyling: PropTypes.bool,
}

export default ProductImageUpload
