import { useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';

import { colors, radius, shadows, spacing } from '@/constants/theme';
import { NewsPost } from '@/types/news';

interface NewsFeedCardProps {
  post: NewsPost;
  truncated?: boolean;
  onPress?: () => void;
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

export const NewsFeedCard = ({ post, truncated = false, onPress }: NewsFeedCardProps) => {
  const [overflows, setOverflows] = useState(false);

  const body = (
    <View style={styles.card}>
      <View style={styles.contentWrap}>
        <Text style={styles.date}>{formatPublishedDate(post.publishedAt)}</Text>

        <Text style={styles.content} numberOfLines={truncated ? 3 : undefined}>
          {post.content}
        </Text>

        {truncated ? (
          <Text
            style={styles.hiddenMeasure}
            onTextLayout={(e) => {
              if (e.nativeEvent.lines.length > 3) setOverflows(true);
            }}
          >
            {post.content}
          </Text>
        ) : null}

        {truncated && overflows && onPress ? (
          <Text style={styles.showMore}>Visa mer</Text>
        ) : null}
      </View>

      {post.imageUrl ? (
        <Image source={{ uri: post.imageUrl }} style={styles.image} resizeMode="cover" />
      ) : null}
    </View>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}>
        {body}
      </Pressable>
    );
  }

  return body;
};

const styles = {
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    overflow: 'hidden' as const,
    ...shadows.card,
  },
  contentWrap: {
    padding: spacing.lg,
    gap: spacing.xs,
  },
  date: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: colors.textMuted,
    letterSpacing: 0.3,
  },
  content: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.textPrimary,
    fontWeight: '500' as const,
  },
  hiddenMeasure: {
    position: 'absolute' as const,
    opacity: 0,
    fontSize: 15,
    lineHeight: 22,
    left: 0,
    right: 0,
  },
  showMore: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: colors.primary,
    marginTop: spacing.xs,
  },
  image: {
    width: '100%' as const,
    height: 180,
  },
} as const;
