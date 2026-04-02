import { useEffect } from 'react';

export default function SEO({ title, description, schema }) {
  useEffect(() => {
    // تحديث عنوان الصفحة
    document.title = title ? `${title} | AURA Premium` : 'AURA Premium Commerce';
    
    // تحديث وصف الصفحة لمحركات البحث
    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.name = 'description';
        document.head.appendChild(metaDesc);
      }
      metaDesc.content = description;
    }

    // حقن Schema Markup (JSON-LD) للـ Rich Snippets في جوجل
    if (schema) {
      let script = document.querySelector('#seo-schema');
      if (!script) {
        script = document.createElement('script');
        script.type = 'application/ld+json';
        script.id = 'seo-schema';
        document.head.appendChild(script);
      }
      script.innerText = JSON.stringify(schema);
    }
    
    // إخلاء الـ Schema عند مغادرة الصفحة لمنع التضارب
    return () => {
      const script = document.querySelector('#seo-schema');
      if (script) script.remove();
    };
  }, [title, description, schema]);

  return null;
}
