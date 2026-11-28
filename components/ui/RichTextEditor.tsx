'use client';

import React, { useEffect, useCallback } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Underline from '@tiptap/extension-underline';
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  List,
  ListOrdered,
  Quote,
  Code,
  Heading1,
  Heading2,
  Heading3,
  Heading4,
  Link2,
  RotateCcw,
  RotateCw,
  Terminal,
} from 'lucide-react';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minHeight?: string;
  label?: string;
}

export function RichTextEditor({
  value,
  onChange,
  placeholder = 'Write content here...',
  minHeight = '140px',
  label,
}: RichTextEditorProps) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3, 4],
        },
        bulletList: {
          keepMarks: true,
          keepAttributes: false,
        },
        orderedList: {
          keepMarks: true,
          keepAttributes: false,
        },
      }),
      Underline,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-amber-400 underline underline-offset-4 decoration-neutral-600 hover:decoration-amber-400',
        },
      }),
    ],
    content: value || '',
    editorProps: {
      attributes: {
        class: `prose prose-invert prose-neutral max-w-none text-xs leading-relaxed focus:outline-none p-3.5 text-neutral-200 min-h-[${minHeight}] font-sans`,
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  // Sync internal state if external value changes (e.g., loaded data or reset)
  useEffect(() => {
    if (editor && value !== editor.getHTML() && !editor.isFocused) {
      editor.commands.setContent(value || '');
    }
  }, [value, editor]);

  const setLink = useCallback(() => {
    if (!editor) return;
    const previousUrl = editor.getAttributes('link').href;
    const url = window.prompt('Enter URL:', previousUrl);

    if (url === null) {
      return;
    }
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  }, [editor]);

  if (!editor) {
    return (
      <div className="rounded-lg border border-neutral-800 bg-neutral-950 p-4 text-xs text-neutral-500 font-mono">
        Initializing Rich Text Editor...
      </div>
    );
  }

  return (
    <div className="space-y-1.5 w-full">
      {label && <label className="text-xs font-mono text-neutral-300 block">{label}</label>}
      <div className="rounded-xl border border-neutral-800 bg-neutral-950/80 overflow-hidden focus-within:border-neutral-600 transition-colors">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-1 p-2 bg-neutral-900/90 border-b border-neutral-800 text-neutral-400">
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
            className={`p-1.5 rounded hover:bg-neutral-800 hover:text-white ${editor.isActive('heading', { level: 1 }) ? 'bg-neutral-800 text-white font-bold' : ''}`}
            title="Heading 1"
          >
            <Heading1 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            className={`p-1.5 rounded hover:bg-neutral-800 hover:text-white ${editor.isActive('heading', { level: 2 }) ? 'bg-neutral-800 text-white font-bold' : ''}`}
            title="Heading 2"
          >
            <Heading2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
            className={`p-1.5 rounded hover:bg-neutral-800 hover:text-white ${editor.isActive('heading', { level: 3 }) ? 'bg-neutral-800 text-white font-bold' : ''}`}
            title="Heading 3"
          >
            <Heading3 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleHeading({ level: 4 }).run()}
            className={`p-1.5 rounded hover:bg-neutral-800 hover:text-white ${editor.isActive('heading', { level: 4 }) ? 'bg-neutral-800 text-white font-bold' : ''}`}
            title="Heading 4"
          >
            <Heading4 className="w-3.5 h-3.5" />
          </button>

          <span className="w-px h-4 bg-neutral-800 mx-1" />

          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBold().run()}
            className={`p-1.5 rounded hover:bg-neutral-800 hover:text-white ${editor.isActive('bold') ? 'bg-neutral-800 text-white font-bold' : ''}`}
            title="Bold"
          >
            <Bold className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleItalic().run()}
            className={`p-1.5 rounded hover:bg-neutral-800 hover:text-white ${editor.isActive('italic') ? 'bg-neutral-800 text-white font-bold' : ''}`}
            title="Italic"
          >
            <Italic className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            className={`p-1.5 rounded hover:bg-neutral-800 hover:text-white ${editor.isActive('underline') ? 'bg-neutral-800 text-white font-bold' : ''}`}
            title="Underline"
          >
            <UnderlineIcon className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleStrike().run()}
            className={`p-1.5 rounded hover:bg-neutral-800 hover:text-white ${editor.isActive('strike') ? 'bg-neutral-800 text-white font-bold' : ''}`}
            title="Strike"
          >
            <Strikethrough className="w-3.5 h-3.5" />
          </button>

          <span className="w-px h-4 bg-neutral-800 mx-1" />

          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={`p-1.5 rounded hover:bg-neutral-800 hover:text-white ${editor.isActive('bulletList') ? 'bg-neutral-800 text-white font-bold' : ''}`}
            title="Bullet List"
          >
            <List className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            className={`p-1.5 rounded hover:bg-neutral-800 hover:text-white ${editor.isActive('orderedList') ? 'bg-neutral-800 text-white font-bold' : ''}`}
            title="Numbered List"
          >
            <ListOrdered className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
            className={`p-1.5 rounded hover:bg-neutral-800 hover:text-white ${editor.isActive('blockquote') ? 'bg-neutral-800 text-white font-bold' : ''}`}
            title="Blockquote"
          >
            <Quote className="w-3.5 h-3.5" />
          </button>

          <span className="w-px h-4 bg-neutral-800 mx-1" />

          <button
            type="button"
            onClick={() => editor.chain().focus().toggleCode().run()}
            className={`p-1.5 rounded hover:bg-neutral-800 hover:text-white ${editor.isActive('code') ? 'bg-neutral-800 text-white font-bold' : ''}`}
            title="Inline Code"
          >
            <Code className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleCodeBlock().run()}
            className={`p-1.5 rounded hover:bg-neutral-800 hover:text-white ${editor.isActive('codeBlock') ? 'bg-neutral-800 text-white font-bold' : ''}`}
            title="Code Block"
          >
            <Terminal className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={setLink}
            className={`p-1.5 rounded hover:bg-neutral-800 hover:text-white ${editor.isActive('link') ? 'bg-neutral-800 text-amber-400 font-bold' : ''}`}
            title="Link"
          >
            <Link2 className="w-3.5 h-3.5" />
          </button>

          <div className="ml-auto flex items-center gap-1">
            <button
              type="button"
              onClick={() => editor.chain().focus().undo().run()}
              disabled={!editor.can().undo()}
              className="p-1.5 rounded hover:bg-neutral-800 hover:text-white disabled:opacity-30"
              title="Undo"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => editor.chain().focus().redo().run()}
              disabled={!editor.can().redo()}
              className="p-1.5 rounded hover:bg-neutral-800 hover:text-white disabled:opacity-30"
              title="Redo"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div style={{ minHeight }} className="p-1">
          <EditorContent editor={editor} />
        </div>
      </div>
    </div>
  );
}
