import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  TouchableOpacity,
  Alert,
  Dimensions,
  ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { Button, Card, Input } from '../../components';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  salary: number;
  attendance: {
    present: number;
    absent: number;
    leave: number;
    total: number;
  };
  joinDate: string;
  status: 'active' | 'inactive' | 'on_leave';
}

interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string;
  status: 'present' | 'absent' | 'leave' | 'half_day';
  checkIn?: string;
  checkOut?: string;
}

interface LeaveRequest {
  id: string;
  employeeId: string;
  type: 'sick' | 'casual' | 'earned' | 'maternity';
  startDate: string;
  endDate: string;
  days: number;
  status: 'pending' | 'approved' | 'rejected';
  reason: string;
}

export const EmployeeDashboardScreen: React.FC = () => {
  const theme = useTheme();
  const [selectedTab, setSelectedTab] = useState<'overview' | 'attendance' | 'leave' | 'salary'>('overview');
  const [searchText, setSearchText] = useState('');

  const [employees, setEmployees] = useState<Employee[]>([
    {
      id: '1',
      name: 'Rajesh Kumar',
      role: 'Sales Executive',
      department: 'Sales',
      email: 'rajesh@cashcalc.com',
      phone: '+91 98765 43210',
      salary: 25000,
      attendance: {
        present: 22,
        absent: 2,
        leave: 1,
        total: 25,
      },
      joinDate: '2023-01-15',
      status: 'active',
    },
    {
      id: '2',
      name: 'Priya Sharma',
      role: 'Cashier',
      department: 'Operations',
      email: 'priya@cashcalc.com',
      phone: '+91 87654 32109',
      salary: 18000,
      attendance: {
        present: 20,
        absent: 3,
        leave: 2,
        total: 25,
      },
      joinDate: '2023-03-20',
      status: 'active',
    },
    {
      id: '3',
      name: 'Amit Singh',
      role: 'Store Manager',
      department: 'Management',
      email: 'amit@cashcalc.com',
      phone: '+91 76543 21098',
      salary: 35000,
      attendance: {
        present: 24,
        absent: 1,
        leave: 0,
        total: 25,
      },
      joinDate: '2022-11-05',
      status: 'active',
    },
    {
      id: '4',
      name: 'Sneha Patel',
      role: 'Inventory Manager',
      department: 'Inventory',
      email: 'sneha@cashcalc.com',
      phone: '+91 65432 10987',
      salary: 22000,
      attendance: {
        present: 18,
        absent: 2,
        leave: 5,
        total: 25,
      },
      joinDate: '2023-06-10',
      status: 'on_leave',
    },
  ]);

  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([
    {
      id: '1',
      employeeId: '1',
      date: '2024-01-15',
      status: 'present',
      checkIn: '09:00 AM',
      checkOut: '06:30 PM',
    },
    {
      id: '2',
      employeeId: '1',
      date: '2024-01-14',
      status: 'present',
      checkIn: '09:15 AM',
      checkOut: '06:45 PM',
    },
    {
      id: '3',
      employeeId: '2',
      date: '2024-01-15',
      status: 'absent',
    },
    {
      id: '4',
      employeeId: '4',
      date: '2024-01-15',
      status: 'leave',
    },
  ]);

  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([
    {
      id: '1',
      employeeId: '4',
      type: 'sick',
      startDate: '2024-01-10',
      endDate: '2024-01-15',
      days: 5,
      status: 'approved',
      reason: 'Medical emergency',
    },
    {
      id: '2',
      employeeId: '2',
      type: 'casual',
      startDate: '2024-01-20',
      endDate: '2024-01-22',
      days: 2,
      status: 'pending',
      reason: 'Personal work',
    },
  ]);

  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const getAttendancePercentage = (attendance: Employee['attendance']) => {
    return ((attendance.present / attendance.total) * 100).toFixed(1);
  };

  const handleEmployeePress = (employee: Employee) => {
    Alert.alert(
      employee.name,
      `Role: ${employee.role}\nDepartment: ${employee.department}\nSalary: ${formatCurrency(employee.salary)}\nStatus: ${employee.status}`,
      [
        { text: 'View Details', onPress: () => console.log('View employee details:', employee.id) },
        { text: 'Edit', onPress: () => console.log('Edit employee:', employee.id) },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleMarkAttendance = (employeeId: string) => {
    Alert.alert(
      'Mark Attendance',
      'Mark attendance for today?',
      [
        { text: 'Present', onPress: () => console.log('Mark present:', employeeId) },
        { text: 'Absent', onPress: () => console.log('Mark absent:', employeeId) },
        { text: 'Leave', onPress: () => console.log('Mark leave:', employeeId) },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleLeaveRequest = (employeeId: string) => {
    Alert.alert(
      'Leave Request',
      'Process leave request?',
      [
        { text: 'Approve', onPress: () => console.log('Approve leave:', employeeId) },
        { text: 'Reject', onPress: () => console.log('Reject leave:', employeeId) },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const TabChip = ({ tab, label }: { tab: typeof selectedTab; label: string }) => {
    const isSelected = selectedTab === tab;
    return (
      <TouchableOpacity
        style={[
          styles.tabChip,
          {
            backgroundColor: isSelected ? theme.colors.primary : theme.colors.card,
            borderColor: isSelected ? theme.colors.primary : theme.colors.border,
          }
        ]}
        onPress={() => setSelectedTab(tab)}
      >
        <Text style={[
          styles.tabChipText,
          { color: isSelected ? '#000' : theme.colors.text }
        ]}>
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  const EmployeeCard = ({ employee }: { employee: Employee }) => {
    const attendancePercentage = getAttendancePercentage(employee.attendance);
    
    return (
      <TouchableOpacity
        style={[styles.employeeCard, { backgroundColor: theme.colors.card }]}
        onPress={() => handleEmployeePress(employee)}
      >
        <View style={styles.employeeHeader}>
          <View style={styles.employeeInfo}>
            <Text style={[styles.employeeName, { color: theme.colors.text }]}>
              {employee.name}
            </Text>
            <Text style={[styles.employeeRole, { color: theme.colors.textSecondary }]}>
              {employee.role}
            </Text>
            <Text style={[styles.employeeDepartment, { color: theme.colors.textMuted }]}>
              {employee.department}
            </Text>
          </View>
          <View style={styles.employeeStatus}>
            <View style={[
              styles.statusBadge,
              { backgroundColor: employee.status === 'active' ? theme.colors.success : 
                               employee.status === 'on_leave' ? theme.colors.warning : theme.colors.error }
            ]}>
              <Text style={[styles.statusText, { color: '#000' }]}>
                {employee.status.replace('_', ' ').toUpperCase()}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.employeeStats}>
          <View style={styles.statItem}>
            <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
              Salary
            </Text>
            <Text style={[styles.statValue, { color: theme.colors.primary }]}>
              {formatCurrency(employee.salary)}
            </Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
              Attendance
            </Text>
            <Text style={[
              styles.statValue,
              { color: parseFloat(attendancePercentage) >= 90 ? theme.colors.success :
                      parseFloat(attendancePercentage) >= 75 ? theme.colors.warning : theme.colors.error }
            ]}>
              {attendancePercentage}%
            </Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
              Present/Total
            </Text>
            <Text style={[styles.statValue, { color: theme.colors.text }]}>
              {employee.attendance.present}/{employee.attendance.total}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderOverview = () => (
    <View>
      <View style={styles.overviewStats}>
        <Card style={[styles.statCard, { backgroundColor: theme.colors.card }] as any}>
          <Text style={[styles.statCardTitle, { color: theme.colors.textSecondary }]}>
            Total Employees
          </Text>
          <Text style={[styles.statCardValue, { color: theme.colors.primary }]}>
            {employees.length}
          </Text>
        </Card>
        
        <Card style={[styles.statCard, { backgroundColor: theme.colors.card }] as any}>
          <Text style={[styles.statCardTitle, { color: theme.colors.textSecondary }]}>
            Active Today
          </Text>
          <Text style={[styles.statCardValue, { color: theme.colors.success }]}>
            {employees.filter(e => e.status === 'active').length}
          </Text>
        </Card>
        
        <Card style={[styles.statCard, { backgroundColor: theme.colors.card }] as any}>
          <Text style={[styles.statCardTitle, { color: theme.colors.textSecondary }]}>
            On Leave
          </Text>
          <Text style={[styles.statCardValue, { color: theme.colors.warning }]}>
            {employees.filter(e => e.status === 'on_leave').length}
          </Text>
        </Card>
        
        <Card style={[styles.statCard, { backgroundColor: theme.colors.card }] as any}>
          <Text style={[styles.statCardTitle, { color: theme.colors.textSecondary }]}>
            Avg Attendance
          </Text>
          <Text style={[styles.statCardValue, { color: theme.colors.info }]}>
            {employees.reduce((sum, e) => sum + parseFloat(getAttendancePercentage(e.attendance)), 0) / employees.length}%
          </Text>
        </Card>
      </View>

      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
        Employee List
      </Text>
      
      <Input
        value={searchText}
        onChangeText={setSearchText}
        placeholder="Search employees by name or department..."
        leftIcon={<Icon name="search" size={20} color={theme.colors.textSecondary} />}
        style={styles.searchInput}
      />

      <FlatList
        data={employees.filter(employee => 
          employee.name.toLowerCase().includes(searchText.toLowerCase()) ||
          employee.department.toLowerCase().includes(searchText.toLowerCase())
        )}
        renderItem={({ item }) => <EmployeeCard employee={item} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );

  const renderAttendance = () => (
    <View>
      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
        Today's Attendance
      </Text>
      
      <FlatList
        data={employees}
        renderItem={({ item }) => (
          <Card style={[styles.attendanceCard, { backgroundColor: theme.colors.card }] as any}>
            <View style={styles.attendanceHeader}>
              <View style={styles.attendanceInfo}>
                <Text style={[styles.attendanceName, { color: theme.colors.text }]}>
                  {item.name}
                </Text>
                <Text style={[styles.attendanceRole, { color: theme.colors.textSecondary }]}>
                  {item.role}
                </Text>
              </View>
              <TouchableOpacity
                style={[styles.markButton, { backgroundColor: theme.colors.primary }]}
                onPress={() => handleMarkAttendance(item.id)}
              >
                <Text style={[styles.markButtonText, { color: '#000' }]}>
                  Mark
                </Text>
              </TouchableOpacity>
            </View>
          </Card>
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );

  const renderLeave = () => (
    <View>
      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
        Leave Requests
      </Text>
      
      <FlatList
        data={leaveRequests}
        renderItem={({ item }) => (
          <Card style={[styles.leaveCard, { backgroundColor: theme.colors.card }] as any}>
            <View style={styles.leaveHeader}>
              <View style={styles.leaveInfo}>
                <Text style={[styles.leaveType, { color: theme.colors.text }]}>
                  {item.type.charAt(0).toUpperCase() + item.type.slice(1)} Leave
                </Text>
                <Text style={[styles.leaveDates, { color: theme.colors.textSecondary }]}>
                  {item.startDate} to {item.endDate}
                </Text>
                <Text style={[styles.leaveReason, { color: theme.colors.textMuted }]}>
                  {item.reason}
                </Text>
              </View>
              <View style={styles.leaveActions}>
                <TouchableOpacity
                  style={[
                    styles.leaveButton,
                    { backgroundColor: item.status === 'approved' ? theme.colors.success : 
                                     item.status === 'rejected' ? theme.colors.error : theme.colors.warning }
                  ]}
                  onPress={() => handleLeaveRequest(item.employeeId)}
                >
                  <Text style={[styles.leaveButtonText, { color: '#000' }]}>
                    {item.status.toUpperCase()}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </Card>
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );

  const renderSalary = () => (
    <View>
      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
        Salary Summary
      </Text>
      
      <View style={styles.salaryStats}>
        <Card style={[styles.salaryCard, { backgroundColor: theme.colors.card }] as any}>
          <Text style={[styles.salaryCardTitle, { color: theme.colors.textSecondary }]}>
            Total Payroll
          </Text>
          <Text style={[styles.salaryCardValue, { color: theme.colors.primary }]}>
            {formatCurrency(employees.reduce((sum, e) => sum + e.salary, 0))}
          </Text>
        </Card>
        
        <Card style={[styles.salaryCard, { backgroundColor: theme.colors.card }] as any}>
          <Text style={[styles.salaryCardTitle, { color: theme.colors.textSecondary }]}>
            Average Salary
          </Text>
          <Text style={[styles.salaryCardValue, { color: theme.colors.info }]}>
            {formatCurrency(employees.reduce((sum, e) => sum + e.salary, 0) / employees.length)}
          </Text>
        </Card>
      </View>

      <FlatList
        data={employees}
        renderItem={({ item }) => (
          <Card style={[styles.salaryEmployeeCard, { backgroundColor: theme.colors.card }] as any}>
            <View style={styles.salaryEmployeeHeader}>
              <View style={styles.salaryEmployeeInfo}>
                <Text style={[styles.salaryEmployeeName, { color: theme.colors.text }]}>
                  {item.name}
                </Text>
                <Text style={[styles.salaryEmployeeRole, { color: theme.colors.textSecondary }]}>
                  {item.role}
                </Text>
              </View>
              <View style={styles.salaryAmount}>
                <Text style={[styles.salaryValue, { color: theme.colors.primary }]}>
                  {formatCurrency(item.salary)}
                </Text>
                <Text style={[styles.salaryPeriod, { color: theme.colors.textMuted }]}>
                  per month
                </Text>
              </View>
            </View>
          </Card>
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <LinearGradient
        colors={theme.colors.gradients.primary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Text style={[styles.title, { color: theme.colors.background }]}>
            Employee Dashboard
          </Text>
          <Text style={[styles.subtitle, { color: theme.colors.background }]}>
            Manage staff, attendance, and payroll
          </Text>
        </View>
      </LinearGradient>

      {/* Tab Navigation */}
      <View style={styles.tabSection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.tabChips}>
            <TabChip tab="overview" label="Overview" />
            <TabChip tab="attendance" label="Attendance" />
            <TabChip tab="leave" label="Leave" />
            <TabChip tab="salary" label="Salary" />
          </View>
        </ScrollView>
      </View>

      {/* Content based on selected tab */}
      <View style={styles.contentSection}>
        {selectedTab === 'overview' && renderOverview()}
        {selectedTab === 'attendance' && renderAttendance()}
        {selectedTab === 'leave' && renderLeave()}
        {selectedTab === 'salary' && renderSalary()}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 24,
  },
  headerContent: {
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 16,
    marginTop: 4,
    opacity: 0.9,
  },
  tabSection: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  tabChips: {
    flexDirection: 'row',
    gap: 8,
  },
  tabChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  tabChipText: {
    fontSize: 14,
    fontWeight: '500',
  },
  contentSection: {
    flex: 1,
    paddingHorizontal: 16,
  },
  overviewStats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    minWidth: (width - 48) / 2 - 8,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  statCardTitle: {
    fontSize: 14,
    marginBottom: 8,
  },
  statCardValue: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  searchInput: {
    marginBottom: 16,
  },
  listContainer: {
    paddingBottom: 80,
  },
  employeeCard: {
    padding: 16,
    marginVertical: 4,
    borderRadius: 12,
  },
  employeeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  employeeInfo: {
    flex: 1,
  },
  employeeName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 2,
  },
  employeeRole: {
    fontSize: 14,
    marginBottom: 2,
  },
  employeeDepartment: {
    fontSize: 12,
  },
  employeeStatus: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '500',
  },
  employeeStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    marginBottom: 2,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  attendanceCard: {
    padding: 16,
    marginVertical: 4,
    borderRadius: 12,
  },
  attendanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  attendanceInfo: {
    flex: 1,
  },
  attendanceName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  attendanceRole: {
    fontSize: 14,
    color: '#A1A1AA',
  },
  markButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  markButtonText: {
    fontSize: 12,
    fontWeight: '500',
  },
  leaveCard: {
    padding: 16,
    marginVertical: 4,
    borderRadius: 12,
  },
  leaveHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  leaveInfo: {
    flex: 1,
  },
  leaveType: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  leaveDates: {
    fontSize: 14,
    marginBottom: 4,
  },
  leaveReason: {
    fontSize: 12,
  },
  leaveActions: {
    alignItems: 'flex-end',
  },
  leaveButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  leaveButtonText: {
    fontSize: 12,
    fontWeight: '500',
  },
  salaryStats: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 24,
  },
  salaryCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  salaryCardTitle: {
    fontSize: 14,
    marginBottom: 8,
  },
  salaryCardValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  salaryEmployeeCard: {
    padding: 16,
    marginVertical: 4,
    borderRadius: 12,
  },
  salaryEmployeeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  salaryEmployeeInfo: {
    flex: 1,
  },
  salaryEmployeeName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  salaryEmployeeRole: {
    fontSize: 14,
    color: '#A1A1AA',
  },
  salaryAmount: {
    alignItems: 'flex-end',
  },
  salaryValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  salaryPeriod: {
    fontSize: 12,
    marginTop: 2,
  },
});
