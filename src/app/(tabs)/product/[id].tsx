import { fetchProduct } from '@/api/products';
import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
    ActivityIndicator,
    Dimensions,
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const REVIEWS = [
    {
        initials: 'SW',
        name: 'Scarlett Wright',
        rating: 5,
        text: '"Literally the best mascara I\'ve ever used. The volume is insane for this price point!"',
        color: '#EDE9FE',
        textColor: '#7C3AED',
    },
    {
        initials: 'JM',
        name: 'James Miller',
        rating: 4,
        text: '"Bought it for my sister and she loves it. Delivery was a bit slow but worth it."',
        color: '#F1F5F9',
        textColor: '#64748B',
    },
];

function Stars({ count, total = 5, size = 12 }: { count: number; total?: number; size?: number }) {
    return (
        <View style={{ flexDirection: 'row', gap: 2 }}>
            {Array.from({ length: total }).map((_, i) => (
                <Text
                    key={i}
                    style={{ fontSize: size, color: i < count ? '#EAB308' : '#CBD5E1' }}
                >
                    ★
                </Text>
            ))}
        </View>
    );
}

export default function ProductScreen() {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();
    const [quantity, setQuantity] = useState(24);
    const [descOpen, setDescOpen] = useState(true);
    const [shipOpen, setShipOpen] = useState(false);

    const { data, isLoading, error } = useQuery({
        queryKey: ['product', id],
        queryFn: () => fetchProduct(id),
    });

    if (isLoading) {
        return (
            <View style={[styles.centered, { paddingTop: insets.top }]}>
                <ActivityIndicator size="large" color="#7C3AED" />
            </View>
        );
    }

    if (error) {
        return (
            <View style={[styles.centered, { paddingTop: insets.top }]}>
                <Text style={styles.errorText}>Failed to load product.</Text>
            </View>
        );
    }

    const product = data;
    const originalPrice = product?.price ? (product.price * 1.0772).toFixed(2) : '10.76';
    const discount = '7.17%';

    return (
        <View style={styles.root}>
            {/* ── Fixed Header ── */}
            <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
                <TouchableOpacity style={styles.iconBtn} onPress={() => router.back()}>
                    <Text style={styles.iconText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Essence</Text>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                    <TouchableOpacity style={styles.iconBtn}>
                        <Text style={styles.iconText}>⇧</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.iconBtn}>
                        <Text style={[styles.iconText, { color: '#1E293B' }]}>♥</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    paddingTop: insets.top + 56,
                    paddingBottom: insets.bottom + 140,
                }}
            >
                {/* ── Hero Image ── */}
                <View style={styles.heroContainer}>
                    <Image
                        source={{ uri: product?.thumbnail ?? 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPk0typMQmSAjEvOqUHGPe_UNAAt2d44IbeyqKYwPv7oSV8r1bCthsQTo_pI8v-rvPeLtWZCTi1lWg69-hGXVfunA-51bbqtLqx7Mai2C_LSEqArFXB3NOnq-I9SnYk9jNY_AoZRi0xgzcGD2desFgmYfi4voYqpQ3YtHDVsLL-bhJJe5MsRmmel6kccPBG1pq3SoIctqqES_92aRfr6GG5L1CvhN1cXp0u3V1pEX3Dt-YkVlsd544n4As5K-b97T3KmJCucHh4k58' }}
                        style={styles.heroImage}
                        resizeMode="cover"
                    />
                    {/* Gradient overlay — simulated with a semi-transparent white strip at bottom */}
                    <View style={styles.heroGradient} />
                </View>

                {/* ── Product Card ── */}
                <View style={styles.cardWrapper}>
                    <View style={styles.card}>
                        <View style={styles.cardTopRow}>
                            <Text style={styles.brandLabel}>Essence Cosmetics</Text>
                            <View style={styles.lowStockBadge}>
                                <View style={styles.lowStockDot} />
                                <Text style={styles.lowStockText}>LOW STOCK</Text>
                            </View>
                        </View>

                        <Text style={styles.productTitle}>{product?.title ?? 'Lash Princess'}</Text>
                        <Text style={styles.productSubtitle}>
                            {product?.description ?? 'False Lash Effect Mascara for extreme volume and defined length.'}
                        </Text>

                        <View style={styles.ratingRow}>
                            <View style={styles.ratingBadge}>
                                <Text style={styles.ratingStar}>★</Text>
                                <Text style={styles.ratingValue}>
                                    {product?.rating?.toFixed(2) ?? '4.94'}
                                </Text>
                            </View>
                            <Text style={styles.reviewCount}>
                                ({product?.stock ? `${product.stock * 10}` : '1,240'} Reviews)
                            </Text>
                        </View>

                        <View style={styles.priceRow}>
                            <Text style={styles.price}>
                                ${product?.price?.toFixed(2) ?? '9.99'}
                            </Text>
                            <Text style={styles.originalPrice}>${originalPrice}</Text>
                            <View style={styles.discountBadge}>
                                <Text style={styles.discountText}>{discount} OFF</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* ── Accordion: Product Description ── */}
                <View style={styles.section}>
                    <TouchableOpacity
                        style={styles.accordionRow}
                        onPress={() => setDescOpen(o => !o)}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.sectionTitle}>Product Description</Text>
                        <Text style={styles.chevron}>{descOpen ? '⌃' : '⌄'}</Text>
                    </TouchableOpacity>
                    {descOpen && (
                        <Text style={styles.bodyText}>
                            Achieve a stunning false lash effect with Essence Lash Princess. The conic-shape fiber brush provides lashes with dramatic volume and sculpted length. Opthalmologically tested and cruelty-free.
                        </Text>
                    )}
                </View>

                {/* ── Accordion: Shipping & Returns ── */}
                <View style={styles.section}>
                    <TouchableOpacity
                        style={styles.accordionRow}
                        onPress={() => setShipOpen(o => !o)}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.sectionTitle}>Shipping &amp; Returns</Text>
                        <Text style={styles.chevron}>{shipOpen ? '⌃' : '⌄'}</Text>
                    </TouchableOpacity>
                    {shipOpen && (
                        <View style={styles.shippingRow}>
                            <View style={styles.shippingItem}>
                                <Text style={styles.shippingIcon}>🚚</Text>
                                <Text style={styles.shippingText}>Ships in 1 month</Text>
                            </View>
                            <View style={styles.shippingItem}>
                                <Text style={styles.shippingIcon}>↩</Text>
                                <Text style={styles.shippingText}>30 days return</Text>
                            </View>
                        </View>
                    )}
                </View>

                {/* ── Reviews ── */}
                <View style={[styles.section, { borderBottomWidth: 0 }]}>
                    <View style={styles.reviewsHeader}>
                        <Text style={styles.sectionTitle}>Reviews</Text>
                        <TouchableOpacity>
                            <Text style={styles.viewAll}>VIEW ALL</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ gap: 12, paddingRight: 16 }}
                    >
                        {REVIEWS.map((r, i) => (
                            <View key={i} style={styles.reviewCard}>
                                <View style={styles.reviewCardTop}>
                                    <View
                                        style={[
                                            styles.avatar,
                                            { backgroundColor: r.color },
                                        ]}
                                    >
                                        <Text style={[styles.avatarText, { color: r.textColor }]}>
                                            {r.initials}
                                        </Text>
                                    </View>
                                    <View>
                                        <Text style={styles.reviewerName}>{r.name}</Text>
                                        <Stars count={r.rating} />
                                    </View>
                                </View>
                                <Text style={styles.reviewText}>{r.text}</Text>
                            </View>
                        ))}
                    </ScrollView>
                </View>
            </ScrollView>

            {/* ── Fixed Footer ── */}
            <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}>
                <Text style={styles.minOrder}>Minimum Order: 24 units</Text>
                <View style={styles.footerControls}>
                    {/* Quantity stepper */}
                    <View style={styles.stepper}>
                        <Pressable
                            style={styles.stepBtn}
                            onPress={() => setQuantity(q => Math.max(24, q - 1))}
                        >
                            <Text style={styles.stepBtnText}>−</Text>
                        </Pressable>
                        <Text style={styles.stepQty}>{quantity}</Text>
                        <Pressable
                            style={styles.stepBtn}
                            onPress={() => setQuantity(q => q + 1)}
                        >
                            <Text style={[styles.stepBtnText, { color: '#7C3AED' }]}>+</Text>
                        </Pressable>
                    </View>

                    {/* Add to Cart */}
                    <TouchableOpacity style={styles.addToCart} activeOpacity={0.85}>
                        <Text style={styles.cartIcon}>🛍</Text>
                        <Text style={styles.addToCartText}>Add to Cart</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    centered: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    errorText: {
        fontSize: 16,
        color: '#EF4444',
    },

    // Header
    header: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingBottom: 10,
        backgroundColor: 'rgba(255,255,255,0.85)',
    },
    iconBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 4,
        elevation: 2,
    },
    iconText: {
        fontSize: 18,
        color: '#1E293B',
    },
    headerTitle: {
        fontFamily: 'serif',
        fontSize: 18,
        fontWeight: '700',
        fontStyle: 'italic',
        color: '#0F172A',
    },

    // Hero
    heroContainer: {
        height: 380,
        width: '100%',
        position: 'relative',
    },
    heroImage: {
        width: '100%',
        height: '100%',
    },
    heroGradient: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 120,
        backgroundColor: 'rgba(255,255,255,0.45)',
    },

    // Product Card
    cardWrapper: {
        paddingHorizontal: 16,
        marginTop: -40,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 24,
        shadowColor: '#000',
        shadowOpacity: 0.12,
        shadowRadius: 20,
        shadowOffset: { width: 0, height: 8 },
        elevation: 8,
        borderWidth: 1,
        borderColor: '#F8FAFC',
    },
    cardTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    brandLabel: {
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 1.5,
        textTransform: 'uppercase',
        color: '#7C3AED',
    },
    lowStockBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: '#FEF2F2',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
    },
    lowStockDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#DC2626',
    },
    lowStockText: {
        fontSize: 9,
        fontWeight: '700',
        color: '#DC2626',
        letterSpacing: 0.5,
    },
    productTitle: {
        fontFamily: 'serif',
        fontSize: 30,
        fontWeight: '800',
        color: '#0F172A',
        lineHeight: 36,
        marginBottom: 8,
    },
    productSubtitle: {
        fontSize: 13,
        color: '#64748B',
        lineHeight: 20,
        marginBottom: 16,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 20,
    },
    ratingBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: '#FEFCE8',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    ratingStar: {
        fontSize: 14,
        color: '#EAB308',
    },
    ratingValue: {
        fontSize: 13,
        fontWeight: '700',
        color: '#A16207',
    },
    reviewCount: {
        fontSize: 12,
        color: '#94A3B8',
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        gap: 10,
    },
    price: {
        fontSize: 36,
        fontWeight: '800',
        color: '#0F172A',
        letterSpacing: -1,
    },
    originalPrice: {
        fontSize: 16,
        color: '#94A3B8',
        textDecorationLine: 'line-through',
        marginBottom: 4,
    },
    discountBadge: {
        backgroundColor: 'rgba(124,58,237,0.1)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        marginBottom: 4,
    },
    discountText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#7C3AED',
    },

    // Sections / Accordion
    section: {
        marginTop: 8,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    accordionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 6,
    },
    sectionTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#0F172A',
    },
    chevron: {
        fontSize: 16,
        color: '#94A3B8',
    },
    bodyText: {
        marginTop: 8,
        fontSize: 13,
        color: '#475569',
        lineHeight: 20,
    },
    shippingRow: {
        flexDirection: 'row',
        gap: 20,
        marginTop: 12,
    },
    shippingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    shippingIcon: {
        fontSize: 14,
    },
    shippingText: {
        fontSize: 12,
        color: '#64748B',
    },

    // Reviews
    reviewsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    viewAll: {
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 1,
        color: '#7C3AED',
    },
    reviewCard: {
        width: 260,
        backgroundColor: '#F8FAFC',
        borderRadius: 14,
        padding: 16,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    reviewCardTop: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 10,
    },
    avatar: {
        width: 34,
        height: 34,
        borderRadius: 17,
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarText: {
        fontSize: 11,
        fontWeight: '700',
    },
    reviewerName: {
        fontSize: 12,
        fontWeight: '700',
        color: '#0F172A',
        marginBottom: 2,
    },
    reviewText: {
        fontSize: 11,
        color: '#475569',
        fontStyle: 'italic',
        lineHeight: 17,
    },

    // Footer
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
        paddingHorizontal: 16,
        paddingTop: 12,
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: -4 },
        elevation: 10,
    },
    minOrder: {
        fontSize: 9,
        fontWeight: '700',
        letterSpacing: 1,
        textTransform: 'uppercase',
        color: '#94A3B8',
        textAlign: 'center',
        marginBottom: 10,
    },
    footerControls: {
        flexDirection: 'row',
        gap: 12,
        alignItems: 'center',
    },
    stepper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 10,
        backgroundColor: '#F8FAFC',
        paddingHorizontal: 4,
    },
    stepBtn: {
        width: 34,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
    },
    stepBtnText: {
        fontSize: 18,
        color: '#94A3B8',
        lineHeight: 22,
    },
    stepQty: {
        width: 30,
        textAlign: 'center',
        fontSize: 14,
        fontWeight: '700',
        color: '#0F172A',
    },
    addToCart: {
        flex: 1,
        backgroundColor: '#7C3AED',
        borderRadius: 12,
        height: 54,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        shadowColor: '#7C3AED',
        shadowOpacity: 0.35,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 4 },
        elevation: 6,
    },
    cartIcon: {
        fontSize: 18,
    },
    addToCartText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
        letterSpacing: 0.3,
    },
});