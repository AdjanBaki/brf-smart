import { NewsPost } from '@/types/news';
import { supabase } from './supabase';

interface DbNewsPost {
  id: string;
  association_id: string;
  author_name: string;
  content: string;
  image_url: string | null;
  published_at: string;
}

function toNewsPost(row: DbNewsPost): NewsPost {
  return {
    id: row.id,
    tenantId: row.association_id,
    authorName: row.author_name,
    content: row.content,
    imageUrl: row.image_url,
    publishedAt: row.published_at,
  };
}

export const newsService = {
  async listNewsPosts(tenantId: string): Promise<NewsPost[]> {
    const { data, error } = await supabase
      .from('news_posts')
      .select('id, association_id, author_name, content, image_url, published_at')
      .eq('association_id', tenantId)
      .order('published_at', { ascending: false });

    if (error) throw new Error(error.message);
    return (data as DbNewsPost[]).map(toNewsPost);
  },

  async createNewsPost(
    tenantId: string,
    input: { authorName: string; content: string; imageUri: string | null }
  ): Promise<NewsPost> {
    let imageUrl: string | null = null;

    if (input.imageUri) {
      console.log('[newsService] Uploading image...');
      imageUrl = await this.uploadImage(tenantId, input.imageUri);
      console.log('[newsService] Image uploaded:', imageUrl);
    }

    console.log('[newsService] Creating post:', { tenantId, authorName: input.authorName, contentLength: input.content.length, hasImage: !!imageUrl });
    const { data, error } = await supabase
      .from('news_posts')
      .insert({
        association_id: tenantId,
        author_name: input.authorName,
        content: input.content,
        image_url: imageUrl,
        published_at: new Date().toISOString(),
      })
      .select('id, association_id, author_name, content, image_url, published_at')
      .single();

    if (error) {
      console.error('[newsService] Insert error:', error);
      throw new Error(error.message);
    }
    console.log('[newsService] Post created:', data.id);
    return toNewsPost(data as DbNewsPost);
  },

  async uploadImage(tenantId: string, uri: string): Promise<string> {
    const fileName = `${tenantId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
    console.log('[newsService] uploadImage fileName:', fileName);

    const response = await fetch(uri);
    const blob = await response.blob();
    console.log('[newsService] Blob created, size:', blob.size);

    const { error } = await supabase.storage
      .from('news-images')
      .upload(fileName, blob, { contentType: 'image/jpeg' });

    if (error) {
      console.error('[newsService] Storage upload error:', error);
      throw new Error(error.message);
    }

    const { data } = supabase.storage.from('news-images').getPublicUrl(fileName);
    console.log('[newsService] Public URL:', data.publicUrl);
    return data.publicUrl;
  },
};
