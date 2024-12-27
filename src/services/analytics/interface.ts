export interface IDataCount {
  adminsCount: number;
  teachersCount: number;
  studentsCount: number;
  parentsCount: number;
  subjectsCount: number;
  maleStudents: number;
  femaleStudents: number;
}

export interface IAttendance {
  weeklyAttendance: any;
}

export interface IFinanceChart {
  name: string;
  income: number;
  expense: number;
}

export interface IResponse extends IDataCount {
  weeklyAttendance: IAttendance;
  financeChartData: IFinanceChart[];
}
