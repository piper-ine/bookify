'use client'

import { zodResolver } from "@hookform/resolvers/zod";
import { ImageIcon, Upload, X } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import {
    DEFAULT_VOICE,
    MAX_FILE_SIZE,
    MAX_IMAGE_SIZE,
    voiceOptions,
} from "@/lib/constants";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { cn } from "@/lib/utils";

const uploadFormSchema = z.object({
    pdfFile: z
        .custom<File>((file) => file instanceof File, "Please upload a PDF file")
        .refine((file) => file.type === "application/pdf", "Only PDF files are supported")
        .refine((file) => file.size <= MAX_FILE_SIZE, "PDF must be 50MB or smaller"),
    coverImage: z
        .custom<File | undefined>((file) => file === undefined || file instanceof File)
        .refine(
            (file) => !file || ["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(file.type),
            "Cover image must be JPG, PNG, or WebP"
        )
        .refine((file) => !file || file.size <= MAX_IMAGE_SIZE, "Cover image must be 10MB or smaller")
        .optional(),
    title: z.string().trim().min(2, "Title must be at least 2 characters"),
    author: z.string().trim().min(2, "Author name must be at least 2 characters"),
    voice: z.enum(["dave", "daniel", "chris", "rachel", "sarah"]),
});

type UploadFormValues = z.infer<typeof uploadFormSchema>;

type FileDropzoneProps = {
    accept: string;
    file?: File;
    hint: string;
    icon: "file" | "image";
    inputId: string;
    onChange: (file?: File) => void;
    title: string;
};

const FileDropzone = ({
    accept,
    file,
    hint,
    icon,
    inputId,
    onChange,
    title,
}: FileDropzoneProps) => {
    const Icon = icon === "file" ? Upload : ImageIcon;

    return (
        <label
            htmlFor={inputId}
            className={cn("upload-dropzone border-2 border-dashed border-[#d8c9ae]", file && "upload-dropzone-uploaded")}
        >
            <input
                id={inputId}
                type="file"
                accept={accept}
                className="sr-only"
                onChange={(event) => onChange(event.target.files?.[0])}
            />
            {file ? (
                <div className="flex w-full max-w-md items-center justify-between gap-3 px-4">
                    <div className="min-w-0 text-center">
                        <p className="upload-dropzone-text truncate">{file.name}</p>
                        <p className="upload-dropzone-hint">
                            {(file.size / (1024 * 1024)).toFixed(1)}MB selected
                        </p>
                    </div>
                    <button
                        type="button"
                        aria-label={`Remove ${file.name}`}
                        className="upload-dropzone-remove"
                        onClick={(event) => {
                            event.preventDefault();
                            onChange(undefined);
                        }}
                    >
                        <X className="size-5" aria-hidden="true" />
                    </button>
                </div>
            ) : (
                <>
                    <Icon className="upload-dropzone-icon" aria-hidden="true" />
                    <p className="upload-dropzone-text">{title}</p>
                    <p className="upload-dropzone-hint">{hint}</p>
                </>
            )}
        </label>
    );
};

const LoadingOverlay = () => {
    return (
        <div className="loading-wrapper">
            <div className="loading-shadow-wrapper auth-shadow">
                <div className="loading-shadow">
                    <Upload className="loading-animation size-10 text-[var(--color-brand)]" aria-hidden="true" />
                    <p className="loading-title">Preparing your book</p>
                    <div className="loading-progress">
                        <div className="loading-progress-item">
                            <span className="loading-progress-status" />
                            <span>Uploading files</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const UploadForm = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const form = useForm<UploadFormValues>({
        resolver: zodResolver(uploadFormSchema),
        defaultValues: {
            coverImage: undefined,
            pdfFile: undefined,
            title: "",
            author: "",
            voice: DEFAULT_VOICE as UploadFormValues["voice"],
        },
    });

    const handleSubmit = async () => {
        setIsSubmitting(true);
        await new Promise((resolve) => setTimeout(resolve, 1200));
        setIsSubmitting(false);
    };

    const maleVoices = [
        ["dave", voiceOptions.dave],
        ["daniel", voiceOptions.daniel],
        ["chris", voiceOptions.chris],
    ] as const;
    const femaleVoices = [
        ["rachel", voiceOptions.rachel],
        ["sarah", voiceOptions.sarah],
    ] as const;

    return (
        <>
            {isSubmitting ? <LoadingOverlay /> : null}
            <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8">
                    <FormField
                        control={form.control}
                        name="pdfFile"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Book PDF File</FormLabel>
                                <FormControl>
                                    <FileDropzone
                                        inputId="pdf-file"
                                        accept="application/pdf"
                                        icon="file"
                                        title="Click to upload PDF"
                                        hint="PDF file (max 50MB)"
                                        file={field.value}
                                        onChange={field.onChange}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="coverImage"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Cover Image (Optional)</FormLabel>
                                <FormControl>
                                    <FileDropzone
                                        inputId="cover-image"
                                        accept="image/jpeg,image/jpg,image/png,image/webp"
                                        icon="image"
                                        title="Click to upload cover image"
                                        hint="Leave empty to auto-generate from PDF"
                                        file={field.value}
                                        onChange={field.onChange}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Title</FormLabel>
                                <FormControl>
                                    <input
                                        className="form-input"
                                        placeholder="ex: Rich Dad Poor Dad"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="author"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Author Name</FormLabel>
                                <FormControl>
                                    <input
                                        className="form-input"
                                        placeholder="ex: Robert Kiyosaki"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="voice"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Choose Assistant Voice</FormLabel>
                                <FormControl>
                                    <div className="space-y-4">
                                        <div className="space-y-3">
                                            <p className="text-sm font-medium text-[var(--text-secondary)]">Male Voices</p>
                                            <div className="voice-selector-options flex-col sm:flex-row">
                                                {maleVoices.map(([value, voice]) => (
                                                    <label
                                                        key={value}
                                                        className={cn(
                                                            "voice-selector-option",
                                                            field.value === value
                                                                ? "voice-selector-option-selected"
                                                                : "voice-selector-option-default"
                                                        )}
                                                    >
                                                        <input
                                                            type="radio"
                                                            name="voice"
                                                            value={value}
                                                            checked={field.value === value}
                                                            onChange={() => field.onChange(value)}
                                                            className="mt-1"
                                                        />
                                                        <span>
                                                            <span className="block font-semibold text-[#3b3b42]">{voice.name}</span>
                                                            <span className="block text-xs leading-4 text-[#5c5a58]">
                                                                {voice.description}
                                                            </span>
                                                        </span>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <p className="text-sm font-medium text-[var(--text-secondary)]">Female Voices</p>
                                            <div className="voice-selector-options flex-col sm:flex-row">
                                                {femaleVoices.map(([value, voice]) => (
                                                    <label
                                                        key={value}
                                                        className={cn(
                                                            "voice-selector-option",
                                                            field.value === value
                                                                ? "voice-selector-option-selected"
                                                                : "voice-selector-option-default"
                                                        )}
                                                    >
                                                        <input
                                                            type="radio"
                                                            name="voice"
                                                            value={value}
                                                            checked={field.value === value}
                                                            onChange={() => field.onChange(value)}
                                                            className="mt-1"
                                                        />
                                                        <span>
                                                            <span className="block font-semibold text-[#3b3b42]">{voice.name}</span>
                                                            <span className="block text-xs leading-4 text-[#5c5a58]">
                                                                {voice.description}
                                                            </span>
                                                        </span>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <button type="submit" className="form-btn" disabled={isSubmitting}>
                        Begin Synthesis
                    </button>
                </form>
            </Form>
        </>
    );
}

export default UploadForm;
