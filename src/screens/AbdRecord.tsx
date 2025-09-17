import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { getAbdOrders } from '../apis/getAbdRecord';
import Navbar from '../components/Navbar';
import { last7DaysYMD, todayYMD, yesterdayYMD } from '../services/date';

export default function AbdRecord({ route }: { route?: any }) {
  const [error, setError] = useState<string | null>(null);
  const [rows, setRows] = useState<any[]>([]);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(50);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [totalPages, setTotalPages] = useState(1);
  const defaultSiteKey = 'easyastro';
  const [siteKey] = useState<string>(route?.params?.siteKey || defaultSiteKey);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [siteLabel, setSiteLabel] = useState<string>(
    route?.params?.siteLabel || defaultSiteKey,
  );

  //------Handle filter button clicks------//
  const handleFilterClick = (filter: string) => {
    setActiveFilter(filter);
    setPage(1); // Reset to first page when changing filter

    switch (filter) {
      case 'all':
        setStartDate('');
        setEndDate('');
        break;
      case 'today':
        const today = todayYMD();
        setStartDate(today);
        setEndDate(today);
        break;
      case 'yesterday':
        const yesterday = yesterdayYMD();
        setStartDate(yesterday);
        setEndDate(yesterday);
        break;
      case 'last7days':
        const sevenDaysAgo = last7DaysYMD();
        const todayDate = todayYMD();
        setStartDate(sevenDaysAgo);
        setEndDate(todayDate);
        break;
      default:
        setStartDate('');
        setEndDate('');
    }
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setError(null);
        const res = await getAbdOrders(
          page,
          limit,
          startDate,
          endDate,
          siteKey,
        );
        const dataToSet = Array.isArray(res) ? res : res?.data;
        setRows(dataToSet || []);
        setTotalPages(res?.totalPages || 1);
      } catch (e: any) {
        setError(e?.message || 'Failed to load');
      }
    };
    fetchOrders();
  }, [page, startDate, endDate, siteKey]);

  return (
    <ScrollView>
      <Navbar />
      <View style={styles.container}>
        <Text style={styles.screenTitle}>Abondoned Orders of {siteLabel}</Text>
        {/* ------Date Filter Buttons------ */}
        <View style={styles.filterSection}>
          <View style={styles.filterButtons}>
            <TouchableOpacity
              style={[
                styles.filterButton,
                activeFilter === 'all' && styles.filterButtonActive,
              ]}
              onPress={() => handleFilterClick('all')}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  activeFilter === 'all' && styles.filterButtonTextActive,
                ]}
              >
                All
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.filterButton,
                activeFilter === 'today' && styles.filterButtonActive,
              ]}
              onPress={() => handleFilterClick('today')}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  activeFilter === 'today' && styles.filterButtonTextActive,
                ]}
              >
                Today
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.filterButton,
                activeFilter === 'yesterday' && styles.filterButtonActive,
              ]}
              onPress={() => handleFilterClick('yesterday')}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  activeFilter === 'yesterday' && styles.filterButtonTextActive,
                ]}
              >
                Yesterday
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.filterButton,
                activeFilter === 'last7days' && styles.filterButtonActive,
              ]}
              onPress={() => handleFilterClick('last7days')}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  activeFilter === 'last7days' && styles.filterButtonTextActive,
                ]}
              >
                Last 7 Days
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {error && <Text style={styles.errorText}>{error}</Text>}
        {/* ------Table------ */}
        <View style={styles.card}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator
            contentContainerStyle={styles.tableContent}
          >
            <View>
              <View style={styles.headerRow}>
                <Text style={[styles.colSerial, styles.headerText]}>S. No</Text>
                <Text style={[styles.colName, styles.headerText]}>
                  Full Name
                </Text>
                <Text style={[styles.colEmail, styles.headerText]}>Email</Text>
                {rows.some(item => item?.remarks) && (
                  <Text style={[styles.colRemarks, styles.headerText]}>
                    Remarks
                  </Text>
                )}
                <Text style={[styles.colAdditional, styles.headerText]}>
                  Additional Products
                </Text>
                <Text style={[styles.colDate, styles.headerText]}>
                  Order Date
                </Text>
                <Text
                  style={[
                    styles.colAmount,
                    styles.headerText,
                    { textAlign: 'right' },
                  ]}
                >
                  Amount
                </Text>
              </View>

              <ScrollView contentContainerStyle={styles.scrollContent}>
                {rows.map((item, i) => (
                  <View key={i} style={styles.dataRow}>
                    <Text style={[styles.serialCell, styles.colSerial]}>
                      {(page - 1) * limit + i + 1}
                    </Text>
                    <Text
                      style={[styles.nameCell, styles.colName]}
                      numberOfLines={1}
                    >
                      {item?.fullName}
                    </Text>
                    <Text
                      style={[styles.emailCell, styles.colEmail]}
                      numberOfLines={1}
                    >
                      {item?.email}
                    </Text>
                    {rows.some(row => row?.remarks) && (
                      <Text
                        style={[styles.emailCell, styles.colRemarks]}
                        numberOfLines={1}
                      >
                        {item?.remarks || ' '}
                      </Text>
                    )}
                    <Text
                      style={[styles.emailCell, styles.colAdditional]}
                      numberOfLines={2}
                    >
                      {item?.additionalProducts || ' '}
                    </Text>
                    <Text
                      style={[styles.emailCell, styles.colDate]}
                      numberOfLines={1}
                    >
                      {item?.orderDate
                        ? new Date(item.orderDate).toLocaleDateString()
                        : ' '}
                    </Text>
                    <Text style={[styles.amountCell, styles.colAmount]}>
                      {item?.amount}
                    </Text>
                  </View>
                ))}

                {rows.length === 0 && !error && (
                  <View style={styles.emptyState}>
                    <Text style={styles.emptyTitle}>No data yet</Text>
                    <Text style={styles.emptySubtitle}>
                      Fetching recent orders…
                    </Text>
                  </View>
                )}
              </ScrollView>
            </View>
          </ScrollView>
          {/* ------Pagination------ */}
          {(totalPages > 1 || rows.length > 0) && (
            <View style={styles.pagination}>
              <TouchableOpacity
                style={[styles.pageBtn, page === 1 && styles.disabledBtn]}
                onPress={() => page > 1 && setPage(page - 1)}
                disabled={page === 1}
              >
                <Text
                  style={[
                    styles.pageBtnText,
                    page === 1 && styles.disabledText,
                  ]}
                >
                  Previous
                </Text>
              </TouchableOpacity>

              <Text style={styles.pageInfo}>
                Page {page} of {totalPages}
              </Text>

              <TouchableOpacity
                style={[
                  styles.pageBtn,
                  page === totalPages && styles.disabledBtn,
                ]}
                onPress={() => page < totalPages && setPage(page + 1)}
                disabled={page === totalPages}
              >
                <Text
                  style={[
                    styles.pageBtnText,
                    page === totalPages && styles.disabledText,
                  ]}
                >
                  Next
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#f1f5f9',
  },
  screenTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },
  errorText: {
    color: 'red',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  headerRow: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerText: {
    fontWeight: '700',
    color: '#0f172a',
  },
  serialHeader: {
    width: 48,
    fontWeight: '700',
  },
  headerCell: {
    flex: 1,
    fontWeight: '700',
  },
  amountHeader: {
    width: 90,
    textAlign: 'right',
    fontWeight: '700',
  },
  scrollContent: {
    paddingVertical: 4,
  },
  tableContent: {
    minWidth: 1000,
  },
  dataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eef2f7',
  },

  serialCell: {
    width: 48,
  },
  nameCell: {
    flex: 1,
    paddingRight: 8,
    fontSize: 14,
    color: '#0f172a',
  },
  emailCell: {
    flex: 1,
    paddingRight: 8,
    fontSize: 13,
    color: '#475569',
  },
  amountCell: {
    width: 90,
    textAlign: 'right',
    fontWeight: '700',
    color: '#0f172a',
  },
  // Column widths to align header and rows
  colSerial: { width: 60 },
  colName: { width: 220 },
  colEmail: { width: 260 },
  colRemarks: { width: 320 },
  colAdditional: { width: 340 },
  colDate: { width: 160 },
  colAmount: { width: 100 },
  emptyState: {
    paddingVertical: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 4,
  },
  emptySubtitle: {
    color: '#64748b',
  },
  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  pageBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#3b82f6',
    borderRadius: 6,
  },
  disabledBtn: {
    backgroundColor: '#e5e7eb',
  },
  pageBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
  disabledText: {
    color: '#94a3b8',
  },
  pageInfo: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '500',
  },
  // Filter section styles
  filterSection: {
    marginBottom: 15,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 8,
  },
  filterButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 6,
    minWidth: 70,
    alignItems: 'center',
  },
  filterButtonActive: {
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
  },
  filterButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748b',
  },
  filterButtonTextActive: {
    color: '#ffffff',
  },
});
