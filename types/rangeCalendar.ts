

export type RangeCalendarProps = {
    selectedStartDay: Date | null;
    selectedEndDay: Date | null;
    onRangeChange: (
        startDate: Date | null,
        endDate: Date | null
    ) => void;
};