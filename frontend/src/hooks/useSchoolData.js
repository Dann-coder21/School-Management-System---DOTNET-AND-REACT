import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { classesApi, studentsApi, teachersApi } from '../api'

export const queryKeys = {
  students: ['students'],
  teachers: ['teachers'],
  classes: ['classes'],
}

export function useStudentsQuery() {
  return useQuery({
    queryKey: queryKeys.students,
    queryFn: studentsApi.list,
    staleTime: 30000,
  })
}

export function useTeachersQuery() {
  return useQuery({
    queryKey: queryKeys.teachers,
    queryFn: teachersApi.list,
    staleTime: 30000,
  })
}

export function useClassesQuery() {
  return useQuery({
    queryKey: queryKeys.classes,
    queryFn: classesApi.list,
    staleTime: 30000,
  })
}

export function useSaveStudentMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, payload }) => (id ? studentsApi.update(id, payload) : studentsApi.create(payload)),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.students })
    },
  })
}

export function useDeleteStudentMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id) => studentsApi.remove(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.students })
    },
  })
}

export function useSaveTeacherMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, payload }) => (id ? teachersApi.update(id, payload) : teachersApi.create(payload)),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.teachers })
    },
  })
}

export function useDeleteTeacherMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id) => teachersApi.remove(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.teachers })
    },
  })
}

export function useSaveClassMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, payload }) => (id ? classesApi.update(id, payload) : classesApi.create(payload)),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.classes })
    },
  })
}

export function useDeleteClassMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id) => classesApi.remove(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.classes })
    },
  })
}
