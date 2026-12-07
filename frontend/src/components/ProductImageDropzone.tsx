import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { CloudUpload, X } from "lucide-react-native";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Alert, Platform, Pressable, Text, View } from "react-native";

export interface PickedProductImage {
  id: string;
  uri: string;
  name: string;
}

interface ProductImageDropzoneProps {
  images: PickedProductImage[];
  onChangeImages: (images: PickedProductImage[]) => void;
  maxImages?: number;
}

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

interface WebFileLike {
  name: string;
  size: number;
  type: string;
}

interface WebInputLike {
  type: string;
  accept: string;
  multiple: boolean;
  style: { display: string };
  files: ArrayLike<WebFileLike> | null;
  onchange: (() => void) | null;
  click: () => void;
  remove: () => void;
}

interface WebDropEventLike {
  preventDefault: () => void;
  stopPropagation: () => void;
  dataTransfer?: { files?: ArrayLike<WebFileLike> };
}

interface WebDropTargetLike {
  addEventListener: (
    event: string,
    handler: (ev: WebDropEventLike) => void
  ) => void;
  removeEventListener: (
    event: string,
    handler: (ev: WebDropEventLike) => void
  ) => void;
}

/**
 * Cross-platform Product Image upload dropzone supporting:
 * - Real HTML5 Drag & Drop + file browser on Web
 * - Native photo library selection via expo-image-picker on iOS & Android
 * - Up to 5 thumbnail previews with individual remove actions
 */
export function ProductImageDropzone({
  images,
  onChangeImages,
  maxImages = 5,
}: ProductImageDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);
  const dropzoneRef = useRef<React.ComponentRef<typeof View>>(null);
  const imagesRef = useRef(images);
  imagesRef.current = images;

  const appendWebFiles = useCallback(
    (fileList: ArrayLike<WebFileLike> | null | undefined) => {
      if (!fileList || fileList.length === 0) return;

      const current = imagesRef.current;
      const remaining = maxImages - current.length;
      if (remaining <= 0) {
        setUploadNotice(`Maximum ${maxImages} images already added.`);
        return;
      }

      const nextAdded: PickedProductImage[] = [];
      let skippedNotice: string | null = null;

      for (let i = 0; i < fileList.length; i++) {
        if (nextAdded.length >= remaining) {
          skippedNotice = `Only up to ${maxImages} images can be uploaded.`;
          break;
        }
        const file = fileList[i];
        const isImageType =
          file.type.startsWith("image/") ||
          /\.(png|jpe?g|heic|heif|webp)$/i.test(file.name);

        if (!isImageType) {
          skippedNotice = "Please choose PNG, JPG, or HEIC image files.";
          continue;
        }
        if (file.size > MAX_FILE_BYTES) {
          skippedNotice = `"${file.name}" exceeds the 10MB limit.`;
          continue;
        }

        const createObjUrl = (
          globalThis as unknown as {
            URL?: { createObjectURL?: (f: unknown) => string };
          }
        ).URL?.createObjectURL;

        const uri = createObjUrl ? createObjUrl(file) : "";
        if (uri) {
          nextAdded.push({
            id: `${file.name}-${Date.now()}-${i}`,
            uri,
            name: file.name,
          });
        }
      }

      setUploadNotice(skippedNotice);
      if (nextAdded.length > 0) {
        onChangeImages([...current, ...nextAdded]);
      }
    },
    [maxImages, onChangeImages]
  );

  // Attach real DOM drag-and-drop listeners on Web
  useEffect(() => {
    if (Platform.OS !== "web") return;
    const node = dropzoneRef.current as unknown as WebDropTargetLike | null;
    if (!node || typeof node.addEventListener !== "function") return;

    const handleDragEnter = (e: WebDropEventLike) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(true);
    };
    const handleDragOver = (e: WebDropEventLike) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(true);
    };
    const handleDragLeave = (e: WebDropEventLike) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
    };
    const handleDrop = (e: WebDropEventLike) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
      appendWebFiles(e.dataTransfer?.files);
    };

    node.addEventListener("dragenter", handleDragEnter);
    node.addEventListener("dragover", handleDragOver);
    node.addEventListener("dragleave", handleDragLeave);
    node.addEventListener("drop", handleDrop);

    return () => {
      node.removeEventListener("dragenter", handleDragEnter);
      node.removeEventListener("dragover", handleDragOver);
      node.removeEventListener("dragleave", handleDragLeave);
      node.removeEventListener("drop", handleDrop);
    };
  }, [appendWebFiles]);

  const handleBrowsePress = async () => {
    if (images.length >= maxImages) {
      setUploadNotice(`Maximum ${maxImages} images already added.`);
      return;
    }
    setUploadNotice(null);

    if (Platform.OS === "web") {
      const doc = (
        globalThis as unknown as {
          document?: {
            createElement: (tag: string) => WebInputLike;
            body?: { appendChild: (el: WebInputLike) => void };
          };
        }
      ).document;

      if (doc) {
        const input = doc.createElement("input");
        input.type = "file";
        input.accept = "image/png,image/jpeg,image/heic,image/webp,image/*";
        input.multiple = true;
        input.style.display = "none";
        input.onchange = () => {
          appendWebFiles(input.files);
          input.remove();
        };
        doc.body?.appendChild(input);
        input.click();
        return;
      }
    }

    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        "Permission Required",
        "Please allow access to your photos to upload product images."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsMultipleSelection: true,
      selectionLimit: maxImages - images.length,
      quality: 0.85,
    });

    if (!result.canceled && result.assets.length > 0) {
      const remaining = maxImages - images.length;
      const picked: PickedProductImage[] = result.assets
        .slice(0, remaining)
        .map((asset, idx) => ({
          id: `${asset.uri}-${Date.now()}-${idx}`,
          uri: asset.uri,
          name: asset.fileName ?? `photo-${images.length + idx + 1}.jpg`,
        }));
      onChangeImages([...images, ...picked]);
    }
  };

  const handleRemoveImage = (id: string) => {
    setUploadNotice(null);
    onChangeImages(images.filter((img) => img.id !== id));
  };

  return (
    <View className="w-full mb-5">
      <View className="flex-row items-center justify-between mb-1.5">
        <Text className="text-sm font-semibold text-agro-ink">
          Product Images (Max {maxImages})
        </Text>
        {images.length > 0 ? (
          <Text className="text-xs font-semibold text-agro-primary">
            {images.length} / {maxImages} added
          </Text>
        ) : null}
      </View>

      <View ref={dropzoneRef}>
        <Pressable
          onPress={handleBrowsePress}
          accessibilityRole="button"
          accessibilityLabel="Browse or drag and drop product images"
          className={`w-full rounded-2xl border-2 border-dashed py-6 px-4 items-center justify-center ${
            isDragging
              ? "border-agro-primary bg-agro-sage/50"
              : "border-agro-primary bg-white active:opacity-85"
          }`}
        >
          <CloudUpload size={34} color="#144D14" strokeWidth={1.9} />
          <Text className="text-sm font-medium text-agro-ink mt-2">
            {isDragging ? "Drop images here" : "Drag & drop or "}
            {!isDragging ? (
              <Text className="text-agro-primary font-semibold underline">
                browse files
              </Text>
            ) : null}
          </Text>
          <Text className="text-xs text-agro-muted mt-1">
            PNG, JPG, HEIC up to 10MB
          </Text>
        </Pressable>
      </View>

      {uploadNotice ? (
        <Text className="text-xs text-red-700 mt-1.5">{uploadNotice}</Text>
      ) : null}

      {images.length > 0 ? (
        <View className="flex-row flex-wrap gap-2.5 mt-3">
          {images.map((item) => (
            <View
              key={item.id}
              className="w-20 h-20 rounded-xl border border-agro-border bg-white overflow-hidden"
            >
              <Image
                source={{ uri: item.uri }}
                style={{ width: "100%", height: "100%" }}
                contentFit="cover"
              />
              <Pressable
                onPress={() => handleRemoveImage(item.id)}
                hitSlop={6}
                accessibilityRole="button"
                accessibilityLabel={`Remove ${item.name}`}
                className="absolute top-1 right-1 w-5 h-5 rounded-full bg-agro-primary items-center justify-center"
              >
                <X size={12} color="#FFFFFF" strokeWidth={2.5} />
              </Pressable>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}
