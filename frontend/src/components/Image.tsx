import {type HTMLProps, useEffect, useState} from "react"

type ImgProps = HTMLProps<HTMLImageElement> & {
  fallbacksrc?: string;
}

const validateImageUrl = (url = '', fallbackValue = '') => {
  const image = new Image();
  image.src = url;
  return image.width > 0 ? url : fallbackValue;
}

export default function ImageWithFallback(props: ImgProps) {
  const [imageUrl, setImageUrl] = useState(props.src || '')

  useEffect(() => {
    const url = validateImageUrl(props?.src || '', props.fallbacksrc);
    setImageUrl(url);
  }, []);

  return (
    <img
      alt={props.alt}
      src={imageUrl}
      style={props.style || {}}
      className={props.className || ''}
      loading={'lazy'}
    />
  )
}