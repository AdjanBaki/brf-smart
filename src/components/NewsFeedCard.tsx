import { Image, Text, View } from 'react-native';

import { colors, radius, spacing } from '@/constants/theme';
import { NewsPost } from '@/types/news';

interface NewsFeedCardProps {
  post: NewsPost;
}

const formatPublishedDate = (isoString: string): string => {
  const date = new Date(isoString);
  return new Intl.DateTimeFormat('sv-SE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

export const NewsFeedCard = ({ post }: NewsFeedCardProps) => {
  return (
    <View style={styles.card}>
      <Text style={styles.date}>{formatPublishedDate(post.publishedAt)}</Text>

      <Text style={styles.content}>{post.content}</Text>

      {post.imageUrl ? (
        <Image source={{ uri: post.imageUrl }} style={styles.image} resizeMode="cover" />
      ) : null}
    </View>
  );
};

const styles = {
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2,
  },
  date: {
    fontSize: 13,
    fontWeight: '500' as const,
    color: colors.textSecondary,
  },
  content: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.textPrimary,
  },
  image: {
    width: '100%' as const,
    height: 220,
    borderRadius: radius.md,
  },
} as const;
