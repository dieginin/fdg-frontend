import type { Round } from "../interfaces/round.interface"
import { fdgApi } from "@/shared/apis/fdg.api"

const getAllRounds = async () => {
  const { data } = await fdgApi.get<Round[]>("/rounds")
  return data
}

const getCurrentRounds = async () => await getAllRounds().then(rs => rs.filter(r => !r.finishedDate))

const getFinishedRounds = async () => await getAllRounds().then(rs => rs.filter(r => r.finishedDate))

export const RoundActions = { getAllRounds, getCurrentRounds, getFinishedRounds }
