import {
  Document,
  Page,
  Text,
  Image,
  Link,
  StyleSheet,
  View,
} from "@react-pdf/renderer";
import { shippingPdfData } from "./inner-page";
import { capitalize } from "@/lib/capitalize";

const styles = StyleSheet.create({
  page: {
    padding: 24,
    fontSize: 10,
    width: "80%",
    fontFamily: "Helvetica",
    color: "#000",
  },
  container: {
    border: "1px solid #ccc",
    borderRadius: 6,
    padding: 16,
  },
  logo: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "left",
    marginBottom: 24,
  },
  heading: {
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "left",
    marginBottom: 4,
    marginTop: 10,
  },
  green: {
    color: "#16a34a", // Tailwind green-600
  },
  grid: {
    display: "flex",
    flexDirection: "column",
    rowGap: 8,
  },
  row: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  label: {
    fontWeight: "bold",
    width: "40%",
    textTransform: "capitalize",
  },
  value: {
    width: "60%",
    textTransform: "capitalize",
  },
  image: {
    width: 72,
    height: "auto",
    border: "1 solid #000",
  },
});

export const ShippingPDFDocument = ({
  decodedData,
}: {
  decodedData: shippingPdfData;
}) => (
  <Document>
    <Page size={{ width: 595.28, height: 440.94 }} style={styles.page}>
      <View style={styles.container}>
        {/* Logo */}
        <Text style={styles.logo}>
          <Text style={styles.green}>ace</Text>cases
        </Text>

        {/* Info Table */}
        <View style={styles.grid}>
          <View style={styles.row}>
            <Text style={styles.label}>Order ID</Text>
            <Text style={styles.value}>{decodedData.orderId}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Name</Text>
            <Text style={styles.value}>{decodedData.name}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Color</Text>
            <Text style={styles.value}>{decodedData.color}</Text>
          </View>
          <View style={styles.heading}>
            <Text>Shipping Address</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Province</Text>
            <Text style={styles.value}>
              {capitalize(decodedData.shippingAddress.province)}
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>City/District</Text>
            <Text style={styles.value}>
              {capitalize(decodedData.shippingAddress.city)}
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Local level</Text>
            <Text style={styles.value}>
              {capitalize(decodedData.shippingAddress.localLevel)}
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Street</Text>
            <Text style={styles.value}>
              {decodedData.shippingAddress.street}
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Address</Text>
            <Text style={styles.value}>
              {decodedData.shippingAddress.address}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Receiver</Text>
            <Text style={styles.value}>
              {decodedData.shippingAddress.receiverName}
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>{decodedData.email}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>
              {decodedData.shippingAddress.phoneNumber}
            </Text>
          </View>
        </View>
      </View>
    </Page>
  </Document>
);
