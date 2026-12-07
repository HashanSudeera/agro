import { ChevronLeft, ChevronRight, X } from "lucide-react-native";
import React, { useEffect, useMemo, useState } from "react";
import { Modal, Pressable, Text, View } from "react-native";

interface AgroCalendarModalProps {
  visible: boolean;
  value: string;
  onSelect: (formattedDate: string) => void;
  onClose: () => void;
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function parseMmDdYyyy(dateStr: string): Date | null {
  const match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(dateStr.trim());
  if (!match) return null;
  const month = parseInt(match[1], 10) - 1;
  const day = parseInt(match[2], 10);
  const year = parseInt(match[3], 10);
  const candidate = new Date(year, month, day);
  if (
    candidate.getFullYear() === year &&
    candidate.getMonth() === month &&
    candidate.getDate() === day
  ) {
    return candidate;
  }
  return null;
}

function formatMmDdYyyy(date: Date): string {
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${mm}/${dd}/${yyyy}`;
}

/**
 * Cross-platform Agro-themed Calendar Picker Modal outputting MM/DD/YYYY.
 */
export function AgroCalendarModal({
  visible,
  value,
  onSelect,
  onClose,
}: AgroCalendarModalProps) {
  const today = useMemo(() => new Date(), []);
  const selectedDate = useMemo(() => parseMmDdYyyy(value), [value]);

  const [viewYear, setViewYear] = useState(
    () => (selectedDate ?? today).getFullYear()
  );
  const [viewMonth, setViewMonth] = useState(
    () => (selectedDate ?? today).getMonth()
  );

  useEffect(() => {
    if (visible) {
      const anchor = selectedDate ?? today;
      setViewYear(anchor.getFullYear());
      setViewMonth(anchor.getMonth());
    }
  }, [visible, selectedDate, today]);

  const calendarCells = useMemo(() => {
    const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: (number | null)[] = [];

    for (let i = 0; i < firstDayOfWeek; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(d);
    }
    while (cells.length % 7 !== 0) {
      cells.push(null);
    }

    const weeks: (number | null)[][] = [];
    for (let i = 0; i < cells.length; i += 7) {
      weeks.push(cells.slice(i, i + 7));
    }
    return weeks;
  }, [viewYear, viewMonth]);

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSelectDay = (day: number) => {
    const chosen = new Date(viewYear, viewMonth, day);
    onSelect(formatMmDdYyyy(chosen));
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable
        onPress={onClose}
        className="flex-1 bg-black/45 items-center justify-center px-5"
      >
        <Pressable
          onPress={(e) => e.stopPropagation()}
          className="w-full max-w-sm rounded-3xl bg-agro-cream border border-agro-border p-5"
        >
          {/* Modal Header */}
          <View className="flex-row items-center justify-between mb-4">
            <Text className="font-display text-lg font-bold text-agro-primary">
              Select Harvest Date
            </Text>
            <Pressable
              onPress={onClose}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Close calendar"
              className="w-8 h-8 rounded-full bg-agro-surface items-center justify-center active:opacity-75"
            >
              <X size={16} color="#144D14" strokeWidth={2.2} />
            </Pressable>
          </View>

          {/* Month Navigation */}
          <View className="flex-row items-center justify-between bg-white border border-agro-border rounded-2xl px-3 py-2.5 mb-3">
            <Pressable
              onPress={handlePrevMonth}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Previous month"
              className="w-8 h-8 rounded-xl bg-agro-surface items-center justify-center active:opacity-80"
            >
              <ChevronLeft size={18} color="#144D14" strokeWidth={2.2} />
            </Pressable>

            <Text className="text-base font-bold text-agro-ink">
              {MONTH_NAMES[viewMonth]} {viewYear}
            </Text>

            <Pressable
              onPress={handleNextMonth}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Next month"
              className="w-8 h-8 rounded-xl bg-agro-surface items-center justify-center active:opacity-80"
            >
              <ChevronRight size={18} color="#144D14" strokeWidth={2.2} />
            </Pressable>
          </View>

          {/* Weekday Headers */}
          <View className="flex-row mb-1.5">
            {WEEKDAYS.map((dayLabel) => (
              <View key={dayLabel} className="flex-1 items-center py-1">
                <Text className="text-xs font-semibold text-agro-muted">
                  {dayLabel}
                </Text>
              </View>
            ))}
          </View>

          {/* Day Grid */}
          <View className="bg-white border border-agro-border rounded-2xl p-2 gap-1">
            {calendarCells.map((week, wIdx) => (
              <View key={wIdx} className="flex-row">
                {week.map((day, dIdx) => {
                  if (day === null) {
                    return <View key={`empty-${dIdx}`} className="flex-1 h-10" />;
                  }

                  const isSelected =
                    selectedDate !== null &&
                    selectedDate.getFullYear() === viewYear &&
                    selectedDate.getMonth() === viewMonth &&
                    selectedDate.getDate() === day;

                  const isToday =
                    today.getFullYear() === viewYear &&
                    today.getMonth() === viewMonth &&
                    today.getDate() === day;

                  return (
                    <Pressable
                      key={`day-${day}`}
                      onPress={() => handleSelectDay(day)}
                      accessibilityRole="button"
                      accessibilityLabel={`${MONTH_NAMES[viewMonth]} ${day}, ${viewYear}`}
                      className={`flex-1 h-10 items-center justify-center rounded-xl ${
                        isSelected
                          ? "bg-agro-primary"
                          : isToday
                            ? "bg-agro-surface border border-agro-primary"
                            : "bg-transparent active:bg-agro-surface/60"
                      }`}
                    >
                      <Text
                        className={`text-sm ${
                          isSelected
                            ? "font-bold text-white"
                            : isToday
                              ? "font-bold text-agro-primary"
                              : "font-medium text-agro-ink"
                        }`}
                      >
                        {day}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            ))}
          </View>

          {/* Footer Quick Actions */}
          <View className="flex-row items-center justify-between gap-3 mt-4">
            <Pressable
              onPress={() => {
                onSelect("");
                onClose();
              }}
              className="flex-1 py-2.5 rounded-xl bg-agro-surface border border-agro-border items-center active:opacity-80"
            >
              <Text className="text-sm font-semibold text-agro-ink">Clear</Text>
            </Pressable>

            <Pressable
              onPress={() => {
                onSelect(formatMmDdYyyy(today));
                onClose();
              }}
              className="flex-1 py-2.5 rounded-xl bg-agro-primary items-center active:bg-agro-primary-hover"
            >
              <Text className="text-sm font-semibold text-white">Today</Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
